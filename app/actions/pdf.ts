"use server"

import { createClient } from "@/lib/supabase/server"
import { getContractById } from "./contracts"
import { generateContractPDF } from "@/lib/pdf-generator"
import { put } from "@vercel/blob"

export async function generateAndStorePDF(contractId: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Not authenticated")
  }

  // Get contract data
  const contract = await getContractById(contractId)

  // Generate PDF
  const pdfBuffer = generateContractPDF(contract)

  // Upload to Vercel Blob
  const filename = `contract-${contract.id}.pdf`
  const blob = await put(filename, pdfBuffer, {
    access: "public",
    contentType: "application/pdf",
  })

  // Update contract with document URL
  const { error } = await supabase.from("contracts").update({ document_url: blob.url }).eq("id", contractId)

  if (error) {
    throw new Error(error.message)
  }

  return blob.url
}

export async function downloadContractPDF(contractId: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    throw new Error("Not authenticated")
  }

  // Get contract data
  const contract = await getContractById(contractId)

  // If PDF already exists, return the URL
  if (contract.document_url) {
    return contract.document_url
  }

  // Otherwise generate and store it
  return await generateAndStorePDF(contractId)
}
