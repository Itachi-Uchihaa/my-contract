import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { getContractById } from "@/app/actions/contracts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Car, Package, CheckCircle, Clock, AlertCircle } from "lucide-react"
import Link from "next/link"
import DashboardHeader from "@/components/dashboard-header"
import DownloadPDFButton from "@/components/download-pdf-button"
import ShareSignatureLinkButton from "@/components/share-signature-link-button"

export default async function ContractDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    redirect("/auth/login")
  }

  const contract = await getContractById(id)

  const sellerSigned = !!contract.seller_signed_at
  const buyerSigned = !!contract.buyer_signed_at
  const bothSigned = sellerSigned && buyerSigned

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <div className="container py-10">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Retour
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold">Détails du contrat</h1>
              <p className="text-muted-foreground">
                Créé le {new Date(contract.created_at).toLocaleDateString("fr-FR")}
              </p>
            </div>
          </div>
          <DownloadPDFButton contractId={contract.id} />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Contract Info */}
          <div className="space-y-6 lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  {contract.contract_type === "vehicle" ? (
                    <Car className="h-8 w-8 text-primary" />
                  ) : (
                    <Package className="h-8 w-8 text-primary" />
                  )}
                  <div>
                    <CardTitle>
                      {contract.contract_type === "vehicle"
                        ? "Contrat de vente - Véhicule"
                        : "Contrat de vente - Objet de valeur"}
                    </CardTitle>
                    <CardDescription>Référence: {contract.id.substring(0, 8).toUpperCase()}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Seller Info */}
                <div>
                  <h3 className="mb-3 font-semibold">Informations du vendeur</h3>
                  <div className="space-y-2 rounded-lg bg-muted/50 p-4">
                    <div className="grid gap-1">
                      <span className="text-sm text-muted-foreground">Nom complet</span>
                      <span className="font-medium">{contract.seller_name}</span>
                    </div>
                    <div className="grid gap-1">
                      <span className="text-sm text-muted-foreground">Adresse</span>
                      <span className="font-medium">{contract.seller_address}</span>
                    </div>
                    <div className="grid gap-1">
                      <span className="text-sm text-muted-foreground">Pièce d'identité</span>
                      <span className="font-medium">{contract.seller_id_number}</span>
                    </div>
                  </div>
                </div>

                {/* Buyer Info */}
                <div>
                  <h3 className="mb-3 font-semibold">Informations de l'acheteur</h3>
                  <div className="space-y-2 rounded-lg bg-muted/50 p-4">
                    <div className="grid gap-1">
                      <span className="text-sm text-muted-foreground">Nom complet</span>
                      <span className="font-medium">{contract.buyer_name}</span>
                    </div>
                    <div className="grid gap-1">
                      <span className="text-sm text-muted-foreground">Adresse</span>
                      <span className="font-medium">{contract.buyer_address}</span>
                    </div>
                    <div className="grid gap-1">
                      <span className="text-sm text-muted-foreground">Pièce d'identité</span>
                      <span className="font-medium">{contract.buyer_id_number}</span>
                    </div>
                  </div>
                </div>

                {/* Item Details */}
                <div>
                  <h3 className="mb-3 font-semibold">Détails du bien</h3>
                  <div className="space-y-2 rounded-lg bg-muted/50 p-4">
                    {contract.contract_type === "vehicle" && (
                      <>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="grid gap-1">
                            <span className="text-sm text-muted-foreground">Marque</span>
                            <span className="font-medium">{contract.vehicle_make}</span>
                          </div>
                          <div className="grid gap-1">
                            <span className="text-sm text-muted-foreground">Modèle</span>
                            <span className="font-medium">{contract.vehicle_model}</span>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="grid gap-1">
                            <span className="text-sm text-muted-foreground">Année</span>
                            <span className="font-medium">{contract.vehicle_year}</span>
                          </div>
                          <div className="grid gap-1">
                            <span className="text-sm text-muted-foreground">Kilométrage</span>
                            <span className="font-medium">{contract.vehicle_mileage?.toLocaleString("fr-FR")} km</span>
                          </div>
                        </div>
                        <div className="grid gap-1">
                          <span className="text-sm text-muted-foreground">Numéro VIN</span>
                          <span className="font-medium">{contract.vehicle_vin}</span>
                        </div>
                      </>
                    )}
                    <div className="grid gap-1">
                      <span className="text-sm text-muted-foreground">Description</span>
                      <span className="font-medium">{contract.item_description}</span>
                    </div>
                  </div>
                </div>

                {contract.contract_type === "vehicle" && (
                  <div>
                    <h3 className="mb-3 font-semibold">État du véhicule</h3>
                    <div className="space-y-3 rounded-lg bg-muted/50 p-4">
                      <div className="flex items-start gap-3">
                        {contract.vehicle_severely_damaged ? (
                          <AlertCircle className="mt-0.5 h-5 w-5 text-orange-500" />
                        ) : (
                          <CheckCircle className="mt-0.5 h-5 w-5 text-green-500" />
                        )}
                        <div>
                          <p className="font-medium">Véhicule accidenté ou reconstruit</p>
                          <p className="text-sm text-muted-foreground">
                            {contract.vehicle_severely_damaged ? "Oui" : "Non"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        {contract.vehicle_commercial_use ? (
                          <AlertCircle className="mt-0.5 h-5 w-5 text-orange-500" />
                        ) : (
                          <CheckCircle className="mt-0.5 h-5 w-5 text-green-500" />
                        )}
                        <div>
                          <p className="font-medium">Usage commercial</p>
                          <p className="text-sm text-muted-foreground">
                            {contract.vehicle_commercial_use ? "Oui (taxi, VTC, etc.)" : "Non"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        {contract.vehicle_insurance_inspection ? (
                          <CheckCircle className="mt-0.5 h-5 w-5 text-blue-500" />
                        ) : (
                          <CheckCircle className="mt-0.5 h-5 w-5 text-green-500" />
                        )}
                        <div>
                          <p className="font-medium">Vérification mécanique par assurance</p>
                          <p className="text-sm text-muted-foreground">
                            {contract.vehicle_insurance_inspection ? "Oui" : "Non"}
                          </p>
                        </div>
                      </div>
                      {contract.vehicle_state_details && (
                        <div className="mt-4 border-t pt-3">
                          <p className="mb-1 text-sm font-medium">Détails supplémentaires</p>
                          <p className="text-sm text-muted-foreground">{contract.vehicle_state_details}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {contract.contract_type === "vehicle" && (
                  <div>
                    <h3 className="mb-3 font-semibold">Obligations financières</h3>
                    <div className="space-y-3 rounded-lg bg-muted/50 p-4">
                      <div className="flex items-start gap-3">
                        {contract.seller_has_debt ? (
                          <AlertCircle className="mt-0.5 h-5 w-5 text-red-500" />
                        ) : (
                          <CheckCircle className="mt-0.5 h-5 w-5 text-green-500" />
                        )}
                        <div className="flex-1">
                          <p className="font-medium">Dette du vendeur</p>
                          <p className="text-sm text-muted-foreground">
                            {contract.seller_has_debt ? "Le vendeur a une dette sur ce véhicule" : "Aucune dette"}
                          </p>
                          {contract.seller_has_debt && contract.seller_debt_details && (
                            <p className="mt-2 text-sm">{contract.seller_debt_details}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        {contract.certificate_non_gage_verified ? (
                          <CheckCircle className="mt-0.5 h-5 w-5 text-green-500" />
                        ) : (
                          <AlertCircle className="mt-0.5 h-5 w-5 text-orange-500" />
                        )}
                        <div>
                          <p className="font-medium">Certificat de non-gage</p>
                          <p className="text-sm text-muted-foreground">
                            {contract.certificate_non_gage_verified ? "Vérifié et valide" : "Non vérifié"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Sale Conditions */}
                <div>
                  <h3 className="mb-3 font-semibold">Conditions de vente</h3>
                  <div className="space-y-2 rounded-lg bg-muted/50 p-4">
                    <div className="grid gap-1">
                      <span className="text-sm text-muted-foreground">Date de vente</span>
                      <span className="font-medium">{new Date(contract.sale_date).toLocaleDateString("fr-FR")}</span>
                    </div>
                    <div className="grid gap-1">
                      <span className="text-sm text-muted-foreground">Méthode de paiement</span>
                      <span className="font-medium">
                        {contract.payment_method === "cash"
                          ? "Espèces"
                          : contract.payment_method === "bank_transfer"
                            ? "Virement bancaire"
                            : "Chèque"}
                      </span>
                    </div>
                    {contract.additional_terms && (
                      <div className="grid gap-1">
                        <span className="text-sm text-muted-foreground">Conditions supplémentaires</span>
                        <span className="font-medium">{contract.additional_terms}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Signatures électroniques</CardTitle>
                <CardDescription>Statut des signatures des deux parties</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div
                    className={`rounded-lg border p-4 ${sellerSigned ? "border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950" : "border-muted bg-muted/50"}`}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      {sellerSigned ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <Clock className="h-5 w-5 text-muted-foreground" />
                      )}
                      <span className="font-semibold">Vendeur</span>
                    </div>
                    <p className="text-sm">{contract.seller_name}</p>
                    <p className="text-xs text-muted-foreground">
                      {sellerSigned
                        ? `Signé le ${new Date(contract.seller_signed_at).toLocaleDateString("fr-FR")}`
                        : "En attente de signature"}
                    </p>
                  </div>
                  <div
                    className={`rounded-lg border p-4 ${buyerSigned ? "border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950" : "border-muted bg-muted/50"}`}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      {buyerSigned ? (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      ) : (
                        <Clock className="h-5 w-5 text-muted-foreground" />
                      )}
                      <span className="font-semibold">Acheteur</span>
                    </div>
                    <p className="text-sm">{contract.buyer_name}</p>
                    <p className="text-xs text-muted-foreground">
                      {buyerSigned
                        ? `Signé le ${new Date(contract.buyer_signed_at).toLocaleDateString("fr-FR")}`
                        : "En attente de signature"}
                    </p>
                  </div>
                </div>

                {!bothSigned && (
                  <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950">
                    <p className="mb-3 text-sm font-medium text-blue-900 dark:text-blue-100">
                      Partagez ce lien avec les deux parties pour qu'elles puissent signer électroniquement :
                    </p>
                    <ShareSignatureLinkButton token={contract.signature_token} />
                  </div>
                )}

                {bothSigned && (
                  <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <p className="text-sm font-medium text-green-900 dark:text-green-100">
                        Contrat complété ! Les deux parties ont signé.
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Prix de vente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">
                  {Number.parseFloat(contract.item_value).toLocaleString("fr-FR")} €
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Statut</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${
                    contract.status === "completed"
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100"
                      : contract.status === "draft"
                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100"
                        : "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-100"
                  }`}
                >
                  {contract.status === "completed"
                    ? "Complété"
                    : contract.status === "draft"
                      ? "En attente de signatures"
                      : "Archivé"}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <DownloadPDFButton contractId={contract.id} variant="outline" />
                <Button className="w-full bg-transparent" variant="outline">
                  Envoyer par email
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
