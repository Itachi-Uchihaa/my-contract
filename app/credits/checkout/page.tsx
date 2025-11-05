import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import Checkout from "@/components/checkout"
import { getProductById } from "@/lib/products"

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    redirect("/auth/login")
  }

  const resolvedSearchParams = await searchParams
  const productId = resolvedSearchParams.product
  if (!productId) {
    redirect("/credits")
  }

  const product = getProductById(productId)
  if (!product) {
    redirect("/credits")
  }

  return (
    <div className="container py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-3xl font-bold">Finaliser votre achat</h1>
          <p className="text-muted-foreground">
            {product.name} - {product.credits} crédits pour {product.priceInCents / 100}€
          </p>
        </div>

        <Checkout productId={productId} />
      </div>
    </div>
  )
}
