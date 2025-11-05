"use client"

import { useCallback, useState, useEffect } from "react"
import { EmbeddedCheckout, EmbeddedCheckoutProvider } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import { startCheckoutSession, getSessionStatus } from "@/app/actions/stripe"
import { addCredits, applyPromoCode } from "@/app/actions/credits"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export default function Checkout({ productId }: { productId: string }) {
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [isComplete, setIsComplete] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [promoCode, setPromoCode] = useState("")
  const [promoMessage, setPromoMessage] = useState<string | null>(null)
  const [promoApplied, setPromoApplied] = useState(false)
  const router = useRouter()

  const fetchClientSecret = useCallback(async (): Promise<string> => {
    const secret = await startCheckoutSession(productId)
    if (!secret) {
      throw new Error("Client secret indisponible")
    }
    setClientSecret(secret)
    // Extract session ID from client secret
    const id = secret.split("_secret_")[0]
    setSessionId(id || null)
    return secret
  }, [productId])

  useEffect(() => {
    if (!clientSecret) return

    const checkStatus = setInterval(async () => {
      if (!sessionId || isProcessing) return

      try {
        const status = await getSessionStatus(sessionId)
        if (status.status === "complete" && !isComplete) {
          setIsProcessing(true)
          clearInterval(checkStatus)

          // Add credits to user account
          const credits = Number.parseInt(status.metadata?.credits || "0")
          if (credits > 0) {
            await addCredits(credits)
          }

          setIsComplete(true)
          setIsProcessing(false)
        }
      } catch (error) {
        console.error("[v0] Error checking session status:", error)
      }
    }, 2000)

    return () => clearInterval(checkStatus)
  }, [clientSecret, sessionId, isComplete, isProcessing])

  if (isComplete) {
    return (
      <Card className="mx-auto max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <CheckCircle className="h-6 w-6 text-primary" />
          </div>
          <CardTitle>Paiement réussi !</CardTitle>
          <CardDescription>Vos crédits ont été ajoutés à votre compte</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => router.push("/dashboard")} className="w-full">
            Retour au tableau de bord
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
  

      {!promoApplied && (
        <div id="checkout">
          <EmbeddedCheckoutProvider stripe={stripePromise} options={{ fetchClientSecret }}>
            <EmbeddedCheckout />
          </EmbeddedCheckoutProvider>
        </div>
      )}
    </div>
  )
}
