"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Download, Loader2 } from "lucide-react"
import { downloadContractPDF } from "@/app/actions/pdf"

export default function DownloadPDFButton({
  contractId,
  variant = "default",
}: { contractId: string; variant?: "default" | "outline" }) {
  const [isLoading, setIsLoading] = useState(false)

  const handleDownload = async () => {
    setIsLoading(true)
    try {
      const pdfUrl = await downloadContractPDF(contractId)

      // Open PDF in new tab
      window.open(pdfUrl, "_blank")
    } catch (error) {
      console.error("[v0] Error downloading PDF:", error)
      alert("Erreur lors du téléchargement du PDF")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      onClick={handleDownload}
      disabled={isLoading}
      variant={variant}
      className={variant === "outline" ? "bg-transparent" : ""}
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Génération...
        </>
      ) : (
        <>
          <Download className="mr-2 h-4 w-4" />
          Télécharger PDF
        </>
      )}
    </Button>
  )
}
