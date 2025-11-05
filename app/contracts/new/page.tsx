import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import ContractGenerator from "@/components/contract-generator"
import { getUserCredits } from "@/app/actions/credits"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { AlertCircle } from "lucide-react"

export default async function NewContractPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) {
    redirect("/auth/login")
  }

  const credits = await getUserCredits()

  if (credits <= 0) {
    return (
      <div className="container py-10">
        <div className="mx-auto max-w-md">
          <Card className="border-destructive">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
                <AlertCircle className="h-6 w-6 text-destructive" />
              </div>
              <CardTitle>Crédits insuffisants</CardTitle>
              <CardDescription>Vous n'avez plus de crédits pour créer un contrat</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-center text-sm text-muted-foreground">
                Achetez des crédits pour continuer à créer des contrats professionnels
              </p>
              <Link href="/credits">
                <Button className="w-full">Acheter des crédits</Button>
              </Link>
              <Link href="/dashboard">
                <Button variant="outline" className="w-full bg-transparent">
                  Retour au tableau de bord
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-10">
      <div className="mb-8 text-center">
        <h1 className="mb-2 text-3xl font-bold">Créer un nouveau contrat</h1>
        <p className="text-muted-foreground">Suivez les étapes pour générer votre contrat de vente sécurisé</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Crédits disponibles : <span className="font-semibold text-foreground">{credits}</span>
        </p>
      </div>

      <ContractGenerator />
    </div>
  )
}
