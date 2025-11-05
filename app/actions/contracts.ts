"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"
import { deductCredit } from "./credits"
import { nanoid } from "nanoid"

export interface ContractFormData {
  contractType: "vehicle" | "valuable_item"
  sellerName: string
  sellerAddress: string
  sellerIdNumber: string
  buyerName: string
  buyerAddress: string
  buyerIdNumber: string
  itemDescription: string
  itemValue: number
  vehicleMake?: string
  vehicleModel?: string
  vehicleYear?: number
  vehicleVin?: string
  vehicleMileage?: number
  vehicleSeverlyDamaged?: boolean
  vehicleCommercialUse?: boolean
  vehicleInsuranceInspection?: boolean
  vehicleStateDetails?: string
  sellerHasDebt?: boolean
  sellerDebtDetails?: string
  certificateNonGageVerified?: boolean
  saleDate: string
  paymentMethod: string
  additionalTerms?: string
}

export async function createContract(formData: ContractFormData) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Not authenticated")
  }

  try {
    await deductCredit()
  } catch (error) {
    throw new Error("Insufficient credits. Please purchase more credits to continue.")
  }

  const signatureToken = nanoid(32)

  const { data, error } = await supabase
    .from("contracts")
    .insert({
      user_id: user.id,
      contract_type: formData.contractType,
      status: "draft",
      seller_name: formData.sellerName,
      seller_address: formData.sellerAddress,
      seller_id_number: formData.sellerIdNumber,
      buyer_name: formData.buyerName,
      buyer_address: formData.buyerAddress,
      buyer_id_number: formData.buyerIdNumber,
      item_description: formData.itemDescription,
      item_value: formData.itemValue,
      vehicle_make: formData.vehicleMake,
      vehicle_model: formData.vehicleModel,
      vehicle_year: formData.vehicleYear,
      vehicle_vin: formData.vehicleVin,
      vehicle_mileage: formData.vehicleMileage,
      vehicle_severely_damaged: formData.vehicleSeverlyDamaged,
      vehicle_commercial_use: formData.vehicleCommercialUse,
      vehicle_insurance_inspection: formData.vehicleInsuranceInspection,
      vehicle_state_details: formData.vehicleStateDetails,
      seller_has_debt: formData.sellerHasDebt,
      seller_debt_details: formData.sellerDebtDetails,
      certificate_non_gage_verified: formData.certificateNonGageVerified,
      signature_token: signatureToken,
      sale_date: formData.saleDate,
      payment_method: formData.paymentMethod,
      additional_terms: formData.additionalTerms,
    })
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  revalidatePath("/dashboard")
  return data
}

export async function getUserContracts() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Not authenticated")
  }

  const { data, error } = await supabase
    .from("contracts")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })

  if (error) {
    throw new Error(error.message)
  }

  return data
}

export async function getContractById(id: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Not authenticated")
  }

  const { data, error } = await supabase.from("contracts").select("*").eq("id", id).eq("user_id", user.id).single()

  if (error) {
    throw new Error(error.message)
  }

  return data
}

export async function getContractByToken(token: string) {
  const supabase = await createClient()

  const { data, error } = await supabase.from("contracts").select("*").eq("signature_token", token).single()

  if (error) {
    throw new Error("Contract not found")
  }

  return data
}

export async function signContract(token: string, role: "seller" | "buyer", signatureData: string) {
  const supabase = await createClient()

  const updateData: Record<string, unknown> = {}

  if (role === "seller") {
    updateData.seller_signed_at = new Date().toISOString()
    updateData.seller_signature_data = signatureData
  } else {
    updateData.buyer_signed_at = new Date().toISOString()
    updateData.buyer_signature_data = signatureData
  }

  const { data, error } = await supabase
    .from("contracts")
    .update(updateData)
    .eq("signature_token", token)
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  if (data.seller_signed_at && data.buyer_signed_at) {
    await supabase.from("contracts").update({ status: "completed" }).eq("id", data.id)
  }

  revalidatePath(`/sign/${token}`)
  return data
}
