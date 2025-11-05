"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, PenTool } from "lucide-react"
import { signContract } from "@/app/actions/contracts"
import SignatureCanvas from "react-signature-canvas"

interface SignatureFormProps {
  token: string
  role: "seller" | "buyer"
  name: string
  alreadySigned: boolean
  signedAt: string | null
}

export function SignatureForm({ token, role, name, alreadySigned, signedAt }: SignatureFormProps) {
  const [isSigning, setIsSigning] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const sigCanvas = useRef<SignatureCanvas>(null)

  const handleSign = () => {
    setIsSigning(true)
  }

  const handleClear = () => {
    sigCanvas.current?.clear()
  }

  const handleSubmit = async () => {
    if (!sigCanvas.current || sigCanvas.current.isEmpty()) {
      alert("Veuillez signer avant de soumettre")
      return
    }

    setIsSubmitting(true)
    try {
      const signatureData = sigCanvas.current.toDataURL()
      await signContract(token, role, signatureData)
      setIsSigning(false)
    } catch (error) {
      alert("Erreur lors de la signature")
      setIsSubmitting(false)
    }
  }

  if (alreadySigned) {
    return (
      <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950">
        <CardHeader>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
            <CardTitle className="text-green-900 dark:text-green-100">
              {role === "seller" ? "Vendeur" : "Acheteur"}
            </CardTitle>
          </div>
          <CardDescription className="text-green-700 dark:text-green-300">Signature complétée</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs text-muted-foreground">
            Signé le {signedAt ? new Date(signedAt).toLocaleDateString("fr-FR") : ""}
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{role === "seller" ? "Vendeur" : "Acheteur"}</CardTitle>
        <CardDescription>Signature requise pour valider le contrat</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium">{name}</p>
        </div>

        {!isSigning ? (
          <Button onClick={handleSign} className="w-full">
            <PenTool className="mr-2 h-4 w-4" />
            Signer le contrat
          </Button>
        ) : (
          <div className="space-y-4">
            <div className="rounded-lg border bg-white">
              <SignatureCanvas
                ref={sigCanvas}
                canvasProps={{
                  className: "w-full h-40 cursor-crosshair",
                }}
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleClear} className="flex-1 bg-transparent" disabled={isSubmitting}>
                Effacer
              </Button>
              <Button onClick={handleSubmit} className="flex-1" disabled={isSubmitting}>
                {isSubmitting ? "Envoi..." : "Confirmer la signature"}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
