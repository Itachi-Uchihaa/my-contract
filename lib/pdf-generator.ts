import { jsPDF } from "jspdf"

interface ContractData {
  id: string
  contract_type: "vehicle" | "valuable_item"
  seller_name: string
  seller_address: string
  seller_id_number: string
  buyer_name: string
  buyer_address: string
  buyer_id_number: string
  item_description: string
  item_value: number
  vehicle_make?: string
  vehicle_model?: string
  vehicle_year?: number
  vehicle_vin?: string
  vehicle_mileage?: number
  vehicle_severely_damaged?: boolean
  vehicle_commercial_use?: boolean
  vehicle_insurance_inspection?: boolean
  vehicle_state_details?: string
  seller_has_debt?: boolean
  seller_debt_details?: string
  certificate_non_gage_verified?: boolean
  seller_signed_at?: string
  buyer_signed_at?: string
  seller_signature_data?: string
  buyer_signature_data?: string
  sale_date: string
  payment_method: string
  additional_terms?: string
  created_at: string
}

export function generateContractPDF(contract: ContractData): Buffer {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  let yPosition = 20

  const addText = (
    text: string,
    x: number,
    y: number,
    options?: { bold?: boolean; size?: number; align?: "left" | "center" | "right" },
  ) => {
    if (options?.bold) doc.setFont("helvetica", "bold")
    else doc.setFont("helvetica", "normal")

    if (options?.size) doc.setFontSize(options.size)
    else doc.setFontSize(11)

    if (options?.align === "center") {
      doc.text(text, pageWidth / 2, y, { align: "center" })
    } else if (options?.align === "right") {
      doc.text(text, pageWidth - x, y, { align: "right" })
    } else {
      doc.text(text, x, y)
    }
  }

  const addWrappedText = (text: string, x: number, y: number, maxWidth: number): number => {
    const lines = doc.splitTextToSize(text, maxWidth)
    doc.text(lines, x, y)
    return lines.length * 6
  }

  // Title
  addText("CONTRAT DE VENTE", pageWidth / 2, yPosition, { bold: true, size: 18, align: "center" })
  yPosition += 10

  addText(contract.contract_type === "vehicle" ? "Véhicule d'occasion" : "Objet de valeur", pageWidth / 2, yPosition, {
    size: 12,
    align: "center",
  })
  yPosition += 15

  // Reference
  addText(`Référence: ${contract.id.substring(0, 8).toUpperCase()}`, 20, yPosition, { size: 9 })
  addText(`Date: ${new Date(contract.created_at).toLocaleDateString("fr-FR")}`, pageWidth - 20, yPosition, {
    size: 9,
    align: "right",
  })
  yPosition += 15

  // Seller Section
  addText("LE VENDEUR", 20, yPosition, { bold: true, size: 13 })
  yPosition += 8
  addText(`Nom: ${contract.seller_name}`, 20, yPosition)
  yPosition += 6
  const sellerAddressHeight = addWrappedText(`Adresse: ${contract.seller_address}`, 20, yPosition, pageWidth - 40)
  yPosition += sellerAddressHeight + 2
  addText(`Pièce d'identité: ${contract.seller_id_number}`, 20, yPosition)
  yPosition += 12

  // Buyer Section
  addText("L'ACHETEUR", 20, yPosition, { bold: true, size: 13 })
  yPosition += 8
  addText(`Nom: ${contract.buyer_name}`, 20, yPosition)
  yPosition += 6
  const buyerAddressHeight = addWrappedText(`Adresse: ${contract.buyer_address}`, 20, yPosition, pageWidth - 40)
  yPosition += buyerAddressHeight + 2
  addText(`Pièce d'identité: ${contract.buyer_id_number}`, 20, yPosition)
  yPosition += 12

  // Item Section
  addText("OBJET DE LA VENTE", 20, yPosition, { bold: true, size: 13 })
  yPosition += 8

  if (contract.contract_type === "vehicle") {
    addText(`Véhicule: ${contract.vehicle_make} ${contract.vehicle_model}`, 20, yPosition)
    yPosition += 6
    addText(`Année: ${contract.vehicle_year}`, 20, yPosition)
    yPosition += 6
    addText(`Kilométrage: ${contract.vehicle_mileage?.toLocaleString("fr-FR")} km`, 20, yPosition)
    yPosition += 6
    addText(`Numéro VIN: ${contract.vehicle_vin}`, 20, yPosition)
    yPosition += 6
  }

  const descHeight = addWrappedText(`Description: ${contract.item_description}`, 20, yPosition, pageWidth - 40)
  yPosition += descHeight + 8

  if (contract.contract_type === "vehicle") {
    if (yPosition > 240) {
      doc.addPage()
      yPosition = 20
    }

    addText("ÉTAT DU VÉHICULE", 20, yPosition, { bold: true, size: 13 })
    yPosition += 8

    addText(`Véhicule accidenté/reconstruit: ${contract.vehicle_severely_damaged ? "OUI" : "NON"}`, 20, yPosition, {
      size: 10,
    })
    yPosition += 6
    addText(`Usage commercial: ${contract.vehicle_commercial_use ? "OUI" : "NON"}`, 20, yPosition, { size: 10 })
    yPosition += 6
    addText(
      `Vérification mécanique par assurance: ${contract.vehicle_insurance_inspection ? "OUI" : "NON"}`,
      20,
      yPosition,
      { size: 10 },
    )
    yPosition += 6

    if (contract.vehicle_state_details) {
      const stateHeight = addWrappedText(`Détails: ${contract.vehicle_state_details}`, 20, yPosition, pageWidth - 40)
      yPosition += stateHeight + 2
    }
    yPosition += 8

    addText("OBLIGATIONS FINANCIÈRES", 20, yPosition, { bold: true, size: 13 })
    yPosition += 8

    addText(`Dette du vendeur: ${contract.seller_has_debt ? "OUI" : "NON"}`, 20, yPosition, { size: 10 })
    yPosition += 6

    if (contract.seller_has_debt && contract.seller_debt_details) {
      const debtHeight = addWrappedText(`Détails: ${contract.seller_debt_details}`, 20, yPosition, pageWidth - 40)
      yPosition += debtHeight + 2
    }

    addText(
      `Certificat de non-gage vérifié: ${contract.certificate_non_gage_verified ? "OUI" : "NON"}`,
      20,
      yPosition,
      { size: 10 },
    )
    yPosition += 12
  }

  // Price Section
  if (yPosition > 240) {
    doc.addPage()
    yPosition = 20
  }

  addText("PRIX DE VENTE", 20, yPosition, { bold: true, size: 13 })
  yPosition += 8
  addText(`${contract.item_value.toLocaleString("fr-FR")} EUR`, 20, yPosition, { bold: true, size: 14 })
  yPosition += 12

  // Payment Section
  addText("CONDITIONS DE PAIEMENT", 20, yPosition, { bold: true, size: 13 })
  yPosition += 8
  const paymentMethod =
    contract.payment_method === "cash"
      ? "Espèces"
      : contract.payment_method === "bank_transfer"
        ? "Virement bancaire"
        : "Chèque"
  addText(`Mode de paiement: ${paymentMethod}`, 20, yPosition)
  yPosition += 6
  addText(`Date de vente: ${new Date(contract.sale_date).toLocaleDateString("fr-FR")}`, 20, yPosition)
  yPosition += 12

  // Additional Terms
  if (contract.additional_terms) {
    addText("CONDITIONS SUPPLÉMENTAIRES", 20, yPosition, { bold: true, size: 13 })
    yPosition += 8
    const termsHeight = addWrappedText(contract.additional_terms, 20, yPosition, pageWidth - 40)
    yPosition += termsHeight + 12
  }

  // Legal Text
  yPosition += 10
  const legalText =
    "Les parties déclarent que la présente vente est conclue en toute connaissance de cause et acceptent les conditions ci-dessus mentionnées. Le vendeur garantit être le propriétaire légitime du bien vendu et qu'il est libre de tout gage ou opposition."
  const legalHeight = addWrappedText(legalText, 20, yPosition, pageWidth - 40)
  yPosition += legalHeight + 20

  if (yPosition > 220) {
    doc.addPage()
    yPosition = 20
  }

  addText("SIGNATURES", 20, yPosition, { bold: true, size: 13 })
  yPosition += 15

  // Seller signature
  addText("Le Vendeur", 30, yPosition, { bold: true })
  addText("L'Acheteur", pageWidth - 80, yPosition, { bold: true })
  yPosition += 5

  if (contract.seller_signature_data) {
    try {
      doc.addImage(contract.seller_signature_data, "PNG", 30, yPosition, 50, 20)
    } catch (e) {
      doc.line(30, yPosition + 10, 80, yPosition + 10)
    }
  } else {
    doc.line(30, yPosition + 10, 80, yPosition + 10)
  }

  if (contract.buyer_signature_data) {
    try {
      doc.addImage(contract.buyer_signature_data, "PNG", pageWidth - 80, yPosition, 50, 20)
    } catch (e) {
      doc.line(pageWidth - 80, yPosition + 10, pageWidth - 30, yPosition + 10)
    }
  } else {
    doc.line(pageWidth - 80, yPosition + 10, pageWidth - 30, yPosition + 10)
  }

  yPosition += 25

  addText(contract.seller_name, 30, yPosition, { size: 9 })
  addText(contract.buyer_name, pageWidth - 80, yPosition, { size: 9 })
  yPosition += 5

  if (contract.seller_signed_at) {
    addText(`Date: ${new Date(contract.seller_signed_at).toLocaleDateString("fr-FR")}`, 30, yPosition, { size: 9 })
  } else {
    addText("Date: _______________", 30, yPosition, { size: 9 })
  }

  if (contract.buyer_signed_at) {
    addText(`Date: ${new Date(contract.buyer_signed_at).toLocaleDateString("fr-FR")}`, pageWidth - 80, yPosition, {
      size: 9,
    })
  } else {
    addText("Date: _______________", pageWidth - 80, yPosition, { size: 9 })
  }

  // Footer
  doc.setFontSize(8)
  doc.setTextColor(128, 128, 128)
  doc.text(
    "Document généré par ContratSecure - Signatures électroniques légalement valides",
    pageWidth / 2,
    doc.internal.pageSize.getHeight() - 10,
    {
      align: "center",
    },
  )

  return Buffer.from(doc.output("arraybuffer"))
}
