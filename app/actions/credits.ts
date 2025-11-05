"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function getUserCredits() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Not authenticated")
  }

  const { data, error } = await supabase
    .from("credits")
    .select("amount")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false })
    .limit(1)

  if (error) {
    throw new Error(error.message)
  }

  const amount = Array.isArray(data) && data.length > 0 ? data[0].amount : 0
  return amount
}

export async function addCredits(amount: number) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Not authenticated")
  }

  // Get current credits (robust to accidental duplicates)
  const {
    data: rows,
    error: fetchError,
  } = await supabase
    .from("credits")
    .select("amount")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false })
    .limit(1)

  if (fetchError) {
    throw new Error(fetchError.message)
  }

  const currentAmount = Array.isArray(rows) && rows.length > 0 ? rows[0].amount : 0
  const newAmount = currentAmount + amount

  // Update credits
  const { error } = await supabase.from("credits").upsert(
    {
      user_id: user.id,
      amount: newAmount,
      updated_at: new Date().toISOString(),
    },
    {
      onConflict: "user_id",
    },
  )

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard")
  return newAmount
}

export async function deductCredit() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Not authenticated")
  }

  // Get current credits (robust to accidental duplicates)
  const {
    data: rows,
    error: fetchError,
  } = await supabase
    .from("credits")
    .select("amount")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false })
    .limit(1)

  if (fetchError) {
    throw new Error(fetchError.message)
  }

  const currentAmount = Array.isArray(rows) && rows.length > 0 ? rows[0].amount : 0

  if (currentAmount <= 0) {
    throw new Error("Insufficient credits")
  }

  const newAmount = currentAmount - 1

  // Update credits
  const { error } = await supabase.from("credits").upsert(
    {
      user_id: user.id,
      amount: newAmount,
      updated_at: new Date().toISOString(),
    },
    {
      onConflict: "user_id",
    },
  )

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard")
  return newAmount
}

export async function applyPromoCode(code: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Not authenticated")
  }

  // Simple hardcoded promo for now
  const normalized = code.trim().toUpperCase()
  const validCodes: Record<string, number> = {
    MYFREE100: 100, // grants 100 credits for free
    FREE10: 10,
  }

  const creditsToGrant = validCodes[normalized]
  if (!creditsToGrant) {
    return { success: false as const, message: "Code promo invalide" }
  }

  // Grant credits using existing flow
  const newAmount = await addCredits(creditsToGrant)
  return { success: true as const, granted: creditsToGrant, newAmount }
}
