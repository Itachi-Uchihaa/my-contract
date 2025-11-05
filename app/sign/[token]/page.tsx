import { getContractByToken } from "@/app/actions/contracts"
import { SignatureForm } from "@/components/signature-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, FileText } from "lucide-react"
import { notFound } from "next/navigation"

export default async function SignContractPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params

  try {
    const contract = await getContractByToken(token)

    const sellerSigned = !!contract.seller_signed_at
    const buyerSigned = !!contract.buyer_signed_at
    const bothSigned = sellerSigned && buyerSigned

    return (
      <div className="container mx-auto max-w-4xl py-12">
        <div className="mb-8 text-center">
          <FileText className="mx-auto mb-4 h-12 w-12 text-primary" />
          <h1 className="text-3xl font-bold">Signature Électronique du Contrat</h1>
          <p className="mt-2 text-muted-foreground">
            Contrat de vente - {contract.contract_type === "vehicle" ? "Véhicule" : "Objet de valeur"}
          </p>
        </div>

        {bothSigned ? (
          <Card className="border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950">
            <CardHeader>
              <div className="flex items-center gap-3">
                <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                <CardTitle className="text-green-900 dark:text-green-100">Contrat Complété</CardTitle>
              </div>
              <CardDescription className="text-green-700 dark:text-green-300">
                Les deux parties ont signé ce contrat. Il est maintenant juridiquement valide.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-lg border border-green-300 bg-white p-4 dark:border-green-800 dark:bg-green-900/20">
                  <div className="mb-2 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="font-semibold">Vendeur</span>
                  </div>
                  <p className="text-sm">{contract.seller_name}</p>
                  <p className="text-xs text-muted-foreground">
                    Signé le {new Date(contract.seller_signed_at).toLocaleDateString("fr-FR")}
                  </p>
                </div>
                <div className="rounded-lg border border-green-300 bg-white p-4 dark:border-green-800 dark:bg-green-900/20">
                  <div className="mb-2 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="font-semibold">Acheteur</span>
                  </div>
                  <p className="text-sm">{contract.buyer_name}</p>
                  <p className="text-xs text-muted-foreground">
                    Signé le {new Date(contract.buyer_signed_at).toLocaleDateString("fr-FR")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Détails du Contrat</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm font-semibold">Vendeur</p>
                    <p className="text-sm text-muted-foreground">{contract.seller_name}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Acheteur</p>
                    <p className="text-sm text-muted-foreground">{contract.buyer_name}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold">Bien</p>
                  <p className="text-sm text-muted-foreground">
                    {contract.contract_type === "vehicle"
                      ? `${contract.vehicle_make} ${contract.vehicle_model} (${contract.vehicle_year})`
                      : contract.item_description}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold">Prix de vente</p>
                  <p className="text-sm text-muted-foreground">
                    {Number.parseFloat(contract.item_value).toLocaleString("fr-FR")} €
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
              <SignatureForm
                token={token}
                role="seller"
                name={contract.seller_name}
                alreadySigned={sellerSigned}
                signedAt={contract.seller_signed_at}
              />
              <SignatureForm
                token={token}
                role="buyer"
                name={contract.buyer_name}
                alreadySigned={buyerSigned}
                signedAt={contract.buyer_signed_at}
              />
            </div>
          </div>
        )}
      </div>
    )
  } catch (error) {
    notFound()
  }
}
