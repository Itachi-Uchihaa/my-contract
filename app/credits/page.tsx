import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import { PRODUCTS } from "@/lib/products"
import Link from "next/link"

export default function CreditsPage() {
  return (
    <div className="container py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="mb-4 text-4xl font-bold">Acheter des crédits</h1>
          <p className="text-muted-foreground">Choisissez le pack qui correspond à vos besoins</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PRODUCTS.map((product, index) => (
            <Card key={product.id} className={index === 1 ? "border-primary" : ""}>
              <CardHeader>
                {index === 1 && (
                  <div className="mb-2 inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Populaire
                  </div>
                )}
                <CardTitle>{product.name}</CardTitle>
                <CardDescription>{product.description}</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{product.priceInCents / 100}€</span>
                  <span className="text-muted-foreground"> / {product.credits} crédits</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="mb-6 space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>{product.credits} contrats</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Stockage sécurisé</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Export PDF</span>
                  </li>
                  {index >= 1 && (
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>Support prioritaire</span>
                    </li>
                  )}
                  {index === 2 && (
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      <span>API access</span>
                    </li>
                  )}
                </ul>
                <Link href={`/credits/checkout?product=${product.id}`}>
                  <Button className="w-full" variant={index === 1 ? "default" : "outline"}>
                    Acheter
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
