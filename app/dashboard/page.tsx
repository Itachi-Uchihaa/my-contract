import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { getUserCredits } from "@/app/actions/credits"
import { getUserContracts } from "@/app/actions/contracts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Plus, CreditCard, Car, Package, Calendar } from "lucide-react"
import Link from "next/link"
import DashboardHeader from "@/components/dashboard-header"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    redirect("/auth/login")
  }

  const [credits, contracts] = await Promise.all([getUserCredits(), getUserContracts()])

  const stats = {
    totalContracts: contracts.length,
    vehicleContracts: contracts.filter((c) => c.contract_type === "vehicle").length,
    itemContracts: contracts.filter((c) => c.contract_type === "valuable_item").length,
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <div className="container py-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Tableau de bord</h1>
            <p className="text-muted-foreground">Gérez vos contrats et vos crédits</p>
          </div>
          <Link href="/contracts/new">
            <Button size="lg">
              <Plus className="mr-2 h-4 w-4" />
              Nouveau contrat
            </Button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid gap-6 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Crédits disponibles</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{credits}</div>
              <Link href="/credits">
                <Button variant="link" className="h-auto p-0 text-xs">
                  Acheter des crédits
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total contrats</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalContracts}</div>
              <p className="text-xs text-muted-foreground">Tous types confondus</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Véhicules</CardTitle>
              <Car className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.vehicleContracts}</div>
              <p className="text-xs text-muted-foreground">Contrats véhicules</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Objets de valeur</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.itemContracts}</div>
              <p className="text-xs text-muted-foreground">Contrats objets</p>
            </CardContent>
          </Card>
        </div>

        {/* Contracts List */}
        <Card>
          <CardHeader>
            <CardTitle>Mes contrats</CardTitle>
            <CardDescription>Liste de tous vos contrats créés</CardDescription>
          </CardHeader>
          <CardContent>
            {contracts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <FileText className="mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="mb-2 text-lg font-semibold">Aucun contrat</h3>
                <p className="mb-4 text-sm text-muted-foreground">Créez votre premier contrat pour commencer</p>
                <Link href="/contracts/new">
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Créer un contrat
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {contracts.map((contract) => (
                  <Link key={contract.id} href={`/dashboard/contracts/${contract.id}`}>
                    <div className="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50">
                      <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                          {contract.contract_type === "vehicle" ? (
                            <Car className="h-5 w-5 text-primary" />
                          ) : (
                            <Package className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        <div>
                          <div className="font-semibold">
                            {contract.contract_type === "vehicle"
                              ? `${contract.vehicle_make} ${contract.vehicle_model}`
                              : contract.item_description?.substring(0, 50)}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>Vendeur: {contract.seller_name}</span>
                            <span>Acheteur: {contract.buyer_name}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="font-semibold">{contract.item_value.toLocaleString("fr-FR")} €</div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {new Date(contract.created_at).toLocaleDateString("fr-FR")}
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          Voir
                        </Button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
