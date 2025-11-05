"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, FileText, Clock, CheckCircle, Star, Menu, X } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <FileText className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">ContratSecure</span>
          </Link>
          <nav className="hidden items-center gap-4 md:flex">
            <Link href="/auth/login">
              <Button variant="ghost">Connexion</Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button>Commencer</Button>
            </Link>
          </nav>
          <button
            type="button"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className="inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-accent focus-visible:ring-2 md:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        {mobileOpen ? (
          <div id="mobile-nav" className="border-t border-border bg-background md:hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-2 py-3">
              <Link href="/auth/login" onClick={() => setMobileOpen(false)}>
                <Button variant="ghost" className="w-full justify-start">
                  Connexion
                </Button>
              </Link>
              <Link href="/auth/sign-up" onClick={() => setMobileOpen(false)}>
                <Button className="w-full">Commencer</Button>
              </Link>
            </div>
          </div>
        ) : null}
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-8 py-20 text-center md:text-left md:py-32">
        <div className="flex max-w-3xl flex-col gap-6 items-center md:items-start">
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-6xl">
            Créez des contrats de vente sécurisés en quelques minutes
          </h1>
          <p className="text-pretty text-lg text-muted-foreground md:text-xl">
            Protégez vos transactions de véhicules et objets de valeur avec des contrats légaux professionnels. Simple,
            rapide et 100% sécurisé.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
            <Link href="/auth/sign-up">
              <Button size="lg" className="w-full sm:w-auto">
                Créer mon premier contrat
              </Button>
            </Link>
            <Link href="#features">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                Découvrir les fonctionnalités
              </Button>
            </Link>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            <span>Conforme à la loi</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            <span>Données cryptées</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            <span>Support 24/7</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="border-t border-border bg-muted/50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Pourquoi choisir ContratSecure ?</h2>
            <p className="mt-4 text-pretty text-muted-foreground">
              Une solution complète pour sécuriser vos transactions importantes
            </p>
          </div>

          <div className="grid gap-6 lg:gap-8 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <Shield className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Protection juridique</CardTitle>
                <CardDescription>
                  Contrats conformes aux normes légales françaises pour protéger vendeur et acheteur
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Clock className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Rapide et simple</CardTitle>
                <CardDescription>
                  Créez un contrat complet en moins de 5 minutes grâce à notre assistant étape par étape
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <FileText className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Documents professionnels</CardTitle>
                <CardDescription>
                  Générez des PDF professionnels prêts à imprimer et signer immédiatement
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Shield className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Stockage sécurisé</CardTitle>
                <CardDescription>
                  Tous vos contrats sont stockés de manière cryptée et accessibles à tout moment
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CheckCircle className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Véhicules et objets</CardTitle>
                <CardDescription>
                  Contrats adaptés pour la vente de véhicules, bijoux, électronique et autres biens de valeur
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Star className="mb-2 h-10 w-10 text-primary" />
                <CardTitle>Support expert</CardTitle>
                <CardDescription>
                  Notre équipe est disponible pour vous accompagner dans la création de vos contrats
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Tarification simple et transparente</h2>
            <p className="mt-4 text-pretty text-muted-foreground">
              Achetez des crédits et créez autant de contrats que nécessaire
            </p>
          </div>

          <div className="grid gap-6 lg:gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Starter</CardTitle>
                <CardDescription>Parfait pour tester le service</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">9€</span>
                  <span className="text-muted-foreground"> / 3 crédits</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>3 contrats</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Stockage sécurisé</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Export PDF</span>
                  </li>
                </ul>
                <Link href="/credits">
                  <Button className="mt-6 w-full bg-transparent" variant="outline">
                    Choisir
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-primary">
              <CardHeader>
                <div className="mb-2 inline-block rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  Populaire
                </div>
                <CardTitle>Pro</CardTitle>
                <CardDescription>Pour les vendeurs réguliers</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">24€</span>
                  <span className="text-muted-foreground"> / 10 crédits</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>10 contrats</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Stockage illimité</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Export PDF</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Support prioritaire</span>
                  </li>
                </ul>
                <Link href="/credits">
                  <Button className="mt-6 w-full">Choisir</Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Business</CardTitle>
                <CardDescription>Pour les professionnels</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">49€</span>
                  <span className="text-muted-foreground"> / 25 crédits</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>25 contrats</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Stockage illimité</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Export PDF</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Support prioritaire</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>API access</span>
                  </li>
                </ul>
                <Link href="/credits">
                  <Button className="mt-6 w-full bg-transparent" variant="outline">
                    Choisir
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="border-t border-border bg-muted/50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl">Ce que disent nos utilisateurs</h2>
          </div>

          <div className="grid gap-6 lg:gap-8 md:grid-cols-3">
            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mb-4 text-sm text-muted-foreground">
                  "J'ai vendu ma voiture en toute sécurité grâce à ContratSecure. Le contrat était professionnel et
                  rassurant pour l'acheteur."
                </p>
                <div className="font-semibold">Marie L.</div>
                <div className="text-sm text-muted-foreground">Particulier</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mb-4 text-sm text-muted-foreground">
                  "Interface simple et rapide. J'ai créé mon contrat en 3 minutes. Parfait pour mes ventes d'occasion
                  régulières."
                </p>
                <div className="font-semibold">Thomas D.</div>
                <div className="text-sm text-muted-foreground">Vendeur régulier</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="mb-4 text-sm text-muted-foreground">
                  "Excellent service pour notre concession. Les contrats sont conformes et le support est réactif."
                </p>
                <div className="font-semibold">Auto Plus</div>
                <div className="text-sm text-muted-foreground">Professionnel</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-primary bg-primary/5">
            <CardContent className="flex flex-col items-center gap-6 py-12 text-center">
              <h2 className="text-balance text-3xl font-bold md:text-4xl">Prêt à sécuriser vos transactions ?</h2>
              <p className="max-w-2xl text-pretty text-muted-foreground">
                Rejoignez des milliers d'utilisateurs qui font confiance à ContratSecure pour leurs ventes d'occasion
              </p>
              <Link href="/auth/sign-up">
                <Button size="lg" className="w-full sm:w-auto">Créer mon compte gratuitement</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:gap-10 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                <span className="font-bold">ContratSecure</span>
              </div>
              <p className="text-sm text-muted-foreground">
                La solution de confiance pour créer des contrats de vente sécurisés
              </p>
            </div>

            <div>
              <h3 className="mb-4 font-semibold">Produit</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-foreground">
                    Fonctionnalités
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Tarifs
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold">Légal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    CGU
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Confidentialité
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 ContratSecure. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
