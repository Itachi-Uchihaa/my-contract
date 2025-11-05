"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, ArrowRight, CheckCircle, Car, Package } from "lucide-react"
import { createContract, type ContractFormData } from "@/app/actions/contracts"
import { useRouter } from "next/navigation"

const STEPS = [
  { id: 1, title: "Type de contrat", description: "Choisissez le type de bien à vendre" },
  { id: 2, title: "Informations vendeur", description: "Vos coordonnées" },
  { id: 3, title: "Informations acheteur", description: "Coordonnées de l'acheteur" },
  { id: 4, title: "Détails du bien", description: "Description et valeur" },
  { id: 5, title: "État du véhicule", description: "Historique et condition" },
  { id: 6, title: "Obligations financières", description: "Dettes et certificats" },
  { id: 7, title: "Conditions de vente", description: "Date et modalités de paiement" },
]

export default function ContractGenerator() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState<Partial<ContractFormData>>({
    contractType: "vehicle",
    paymentMethod: "cash",
    vehicleSeverlyDamaged: false,
    vehicleCommercialUse: false,
    vehicleInsuranceInspection: false,
    sellerHasDebt: false,
    certificateNonGageVerified: false,
  })

  const updateFormData = (field: keyof ContractFormData, value: string | number | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => {
    if (formData.contractType === "valuable_item") {
      if (currentStep === 4) {
        setCurrentStep(7) // Skip to conditions
        return
      }
    }
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1)
      setError(null)
    }
  }

  const prevStep = () => {
    if (formData.contractType === "valuable_item" && currentStep === 7) {
      setCurrentStep(4)
      return
    }
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      setError(null)
    }
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    setError(null)

    try {
      const contract = await createContract(formData as ContractFormData)
      router.push(`/dashboard/contracts/${contract.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue")
      setIsSubmitting(false)
    }
  }

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return !!formData.contractType
      case 2:
        return !!(formData.sellerName && formData.sellerAddress && formData.sellerIdNumber)
      case 3:
        return !!(formData.buyerName && formData.buyerAddress && formData.buyerIdNumber)
      case 4:
        if (formData.contractType === "vehicle") {
          return !!(
            formData.itemDescription &&
            formData.itemValue &&
            formData.vehicleMake &&
            formData.vehicleModel &&
            formData.vehicleYear &&
            formData.vehicleVin
          )
        }
        return !!(formData.itemDescription && formData.itemValue)
      case 5:
      case 6:
        return true // Optional fields, always valid
      case 7:
        return !!(formData.saleDate && formData.paymentMethod)
      default:
        return false
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="mb-4 flex items-center justify-between">
          {STEPS.map((step, index) => {
            if (formData.contractType === "valuable_item" && (step.id === 5 || step.id === 6)) {
              return null
            }
            return (
              <div key={step.id} className="flex flex-1 items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                      currentStep >= step.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-muted bg-background text-muted-foreground"
                    }`}
                  >
                    {currentStep > step.id ? <CheckCircle className="h-5 w-5" /> : step.id}
                  </div>
                  <span className="mt-2 hidden text-xs font-medium md:block">{step.title}</span>
                </div>
                {index < STEPS.length - 1 && (
                  <div className={`mx-2 h-0.5 flex-1 ${currentStep > step.id ? "bg-primary" : "bg-muted"}`} />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Step Content */}
      <Card>
        <CardHeader>
          <CardTitle>{STEPS[currentStep - 1].title}</CardTitle>
          <CardDescription>{STEPS[currentStep - 1].description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: Contract Type */}
          {currentStep === 1 && (
            <RadioGroup value={formData.contractType} onValueChange={(value) => updateFormData("contractType", value)}>
              <div className="grid gap-4 md:grid-cols-2">
                <Label
                  htmlFor="vehicle"
                  className={`flex cursor-pointer flex-col items-center gap-4 rounded-lg border-2 p-6 transition-colors ${
                    formData.contractType === "vehicle" ? "border-primary bg-primary/5" : "border-muted"
                  }`}
                >
                  <RadioGroupItem value="vehicle" id="vehicle" className="sr-only" />
                  <Car className="h-12 w-12 text-primary" />
                  <div className="text-center">
                    <div className="font-semibold">Véhicule</div>
                    <div className="text-sm text-muted-foreground">Voiture, moto, scooter...</div>
                  </div>
                </Label>

                <Label
                  htmlFor="valuable_item"
                  className={`flex cursor-pointer flex-col items-center gap-4 rounded-lg border-2 p-6 transition-colors ${
                    formData.contractType === "valuable_item" ? "border-primary bg-primary/5" : "border-muted"
                  }`}
                >
                  <RadioGroupItem value="valuable_item" id="valuable_item" className="sr-only" />
                  <Package className="h-12 w-12 text-primary" />
                  <div className="text-center">
                    <div className="font-semibold">Objet de valeur</div>
                    <div className="text-sm text-muted-foreground">Bijoux, électronique, art...</div>
                  </div>
                </Label>
              </div>
            </RadioGroup>
          )}

          {/* Step 2: Seller Information */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="sellerName">Nom complet</Label>
                <Input
                  id="sellerName"
                  placeholder="Jean Dupont"
                  value={formData.sellerName || ""}
                  onChange={(e) => updateFormData("sellerName", e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="sellerAddress">Adresse complète</Label>
                <Textarea
                  id="sellerAddress"
                  placeholder="123 Rue de la Paix, 75001 Paris"
                  value={formData.sellerAddress || ""}
                  onChange={(e) => updateFormData("sellerAddress", e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="sellerIdNumber">Numéro de pièce d'identité</Label>
                <Input
                  id="sellerIdNumber"
                  placeholder="CNI ou Passeport"
                  value={formData.sellerIdNumber || ""}
                  onChange={(e) => updateFormData("sellerIdNumber", e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 3: Buyer Information */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="buyerName">Nom complet</Label>
                <Input
                  id="buyerName"
                  placeholder="Marie Martin"
                  value={formData.buyerName || ""}
                  onChange={(e) => updateFormData("buyerName", e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="buyerAddress">Adresse complète</Label>
                <Textarea
                  id="buyerAddress"
                  placeholder="456 Avenue des Champs, 69001 Lyon"
                  value={formData.buyerAddress || ""}
                  onChange={(e) => updateFormData("buyerAddress", e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="buyerIdNumber">Numéro de pièce d'identité</Label>
                <Input
                  id="buyerIdNumber"
                  placeholder="CNI ou Passeport"
                  value={formData.buyerIdNumber || ""}
                  onChange={(e) => updateFormData("buyerIdNumber", e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Step 4: Item Details */}
          {currentStep === 4 && (
            <div className="space-y-4">
              {formData.contractType === "vehicle" ? (
                <>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="vehicleMake">Marque</Label>
                      <Input
                        id="vehicleMake"
                        placeholder="Renault"
                        value={formData.vehicleMake || ""}
                        onChange={(e) => updateFormData("vehicleMake", e.target.value)}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="vehicleModel">Modèle</Label>
                      <Input
                        id="vehicleModel"
                        placeholder="Clio"
                        value={formData.vehicleModel || ""}
                        onChange={(e) => updateFormData("vehicleModel", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="grid gap-2">
                      <Label htmlFor="vehicleYear">Année</Label>
                      <Input
                        id="vehicleYear"
                        type="number"
                        placeholder="2020"
                        value={formData.vehicleYear || ""}
                        onChange={(e) => updateFormData("vehicleYear", Number.parseInt(e.target.value))}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="vehicleMileage">Kilométrage</Label>
                      <Input
                        id="vehicleMileage"
                        type="number"
                        placeholder="50000"
                        value={formData.vehicleMileage || ""}
                        onChange={(e) => updateFormData("vehicleMileage", Number.parseInt(e.target.value))}
                      />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="vehicleVin">Numéro VIN</Label>
                    <Input
                      id="vehicleVin"
                      placeholder="VF1RFD00123456789"
                      value={formData.vehicleVin || ""}
                      onChange={(e) => updateFormData("vehicleVin", e.target.value)}
                    />
                  </div>
                </>
              ) : null}
              <div className="grid gap-2">
                <Label htmlFor="itemDescription">Description détaillée</Label>
                <Textarea
                  id="itemDescription"
                  placeholder="Décrivez le bien en détail..."
                  value={formData.itemDescription || ""}
                  onChange={(e) => updateFormData("itemDescription", e.target.value)}
                  rows={4}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="itemValue">Prix de vente (€)</Label>
                <Input
                  id="itemValue"
                  type="number"
                  placeholder="5000"
                  value={formData.itemValue || ""}
                  onChange={(e) => updateFormData("itemValue", Number.parseFloat(e.target.value))}
                />
              </div>
            </div>
          )}

          {currentStep === 5 && formData.contractType === "vehicle" && (
            <div className="space-y-6">
              <div className="rounded-lg border bg-muted/50 p-4">
                <p className="text-sm text-muted-foreground">
                  Ces informations sont essentielles pour la transparence de la transaction et la protection juridique
                  des deux parties.
                </p>
              </div>

              <div className="space-y-4">
                <Label className="text-base font-semibold">L'un des éléments suivants décrit-il le véhicule ?</Label>

                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="vehicleSeverlyDamaged"
                    checked={formData.vehicleSeverlyDamaged}
                    onCheckedChange={(checked) => updateFormData("vehicleSeverlyDamaged", checked as boolean)}
                  />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor="vehicleSeverlyDamaged" className="cursor-pointer font-normal">
                      Il a été gravement accidenté ou reconstruit
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Le véhicule a subi des dommages importants nécessitant une reconstruction majeure
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="vehicleCommercialUse"
                    checked={formData.vehicleCommercialUse}
                    onCheckedChange={(checked) => updateFormData("vehicleCommercialUse", checked as boolean)}
                  />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor="vehicleCommercialUse" className="cursor-pointer font-normal">
                      Il a été utilisé à des fins commerciales
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Par exemple : taxi, VTC, véhicule de livraison, auto-école
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="vehicleInsuranceInspection"
                    checked={formData.vehicleInsuranceInspection}
                    onCheckedChange={(checked) => updateFormData("vehicleInsuranceInspection", checked as boolean)}
                  />
                  <div className="grid gap-1.5 leading-none">
                    <Label htmlFor="vehicleInsuranceInspection" className="cursor-pointer font-normal">
                      Il a fait l'objet d'une vérification mécanique par une société d'assurance
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Suite à un sinistre ou dans le cadre d'une expertise
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="vehicleStateDetails">Détails supplémentaires sur l'état du véhicule (optionnel)</Label>
                <Textarea
                  id="vehicleStateDetails"
                  placeholder="Décrivez tout élément important concernant l'historique ou l'état du véhicule : réparations effectuées, entretien régulier, défauts connus, etc."
                  value={formData.vehicleStateDetails || ""}
                  onChange={(e) => updateFormData("vehicleStateDetails", e.target.value)}
                  rows={5}
                />
                <p className="text-sm text-muted-foreground">
                  Cette section permet d'ajouter toute information pertinente non couverte par les questions ci-dessus
                </p>
              </div>
            </div>
          )}

          {currentStep === 6 && formData.contractType === "vehicle" && (
            <div className="space-y-6">
              <div className="rounded-lg border bg-muted/50 p-4">
                <p className="text-sm text-muted-foreground">
                  Ces informations garantissent que le véhicule peut être légalement transféré sans encombre.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-3">
                  <Label className="text-base font-semibold">
                    Le vendeur a-t-il une obligation (une dette) envers un créancier quant au véhicule ?
                  </Label>
                  <RadioGroup
                    value={formData.sellerHasDebt ? "yes" : "no"}
                    onValueChange={(value) => updateFormData("sellerHasDebt", value === "yes")}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="no" id="no-debt" />
                      <Label htmlFor="no-debt" className="cursor-pointer font-normal">
                        Non, aucune dette
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="yes" id="yes-debt" />
                      <Label htmlFor="yes-debt" className="cursor-pointer font-normal">
                        Oui, il existe une dette
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {formData.sellerHasDebt && (
                  <div className="grid gap-2">
                    <Label htmlFor="sellerDebtDetails">Détails de la dette</Label>
                    <Textarea
                      id="sellerDebtDetails"
                      placeholder="Précisez la nature de la dette, le créancier, le montant restant dû, et les modalités de remboursement..."
                      value={formData.sellerDebtDetails || ""}
                      onChange={(e) => updateFormData("sellerDebtDetails", e.target.value)}
                      rows={4}
                    />
                  </div>
                )}

                <div className="space-y-3">
                  <Label className="text-base font-semibold">Certificat de non-gage</Label>
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      id="certificateNonGageVerified"
                      checked={formData.certificateNonGageVerified}
                      onCheckedChange={(checked) => updateFormData("certificateNonGageVerified", checked as boolean)}
                    />
                    <div className="grid gap-1.5 leading-none">
                      <Label htmlFor="certificateNonGageVerified" className="cursor-pointer font-normal">
                        Le certificat de non-gage a été vérifié et est valide
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Ce certificat prouve que le véhicule n'est pas gagé et peut être vendu librement. Il est
                        obligatoire pour toute vente de véhicule d'occasion.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950">
                  <p className="text-sm text-blue-900 dark:text-blue-100">
                    <strong>Important :</strong> Le certificat de non-gage (ou certificat de situation administrative)
                    peut être obtenu gratuitement sur le site de l'ANTS (Agence Nationale des Titres Sécurisés). Il est
                    valable 15 jours.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 7: Sale Conditions */}
          {currentStep === 7 && (
            <div className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="saleDate">Date de vente</Label>
                <Input
                  id="saleDate"
                  type="date"
                  value={formData.saleDate || ""}
                  onChange={(e) => updateFormData("saleDate", e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>Méthode de paiement</Label>
                <RadioGroup
                  value={formData.paymentMethod}
                  onValueChange={(value) => updateFormData("paymentMethod", value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="cash" id="cash" />
                    <Label htmlFor="cash" className="cursor-pointer font-normal">
                      Espèces
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="bank_transfer" id="bank_transfer" />
                    <Label htmlFor="bank_transfer" className="cursor-pointer font-normal">
                      Virement bancaire
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="check" id="check" />
                    <Label htmlFor="check" className="cursor-pointer font-normal">
                      Chèque
                    </Label>
                  </div>
                </RadioGroup>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="additionalTerms">Conditions supplémentaires (optionnel)</Label>
                <Textarea
                  id="additionalTerms"
                  placeholder="Ajoutez des conditions particulières..."
                  value={formData.additionalTerms || ""}
                  onChange={(e) => updateFormData("additionalTerms", e.target.value)}
                  rows={4}
                />
              </div>
            </div>
          )}

          {error && <div className="rounded-lg bg-destructive/10 p-4 text-sm text-destructive">{error}</div>}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-4">
            <Button variant="outline" onClick={prevStep} disabled={currentStep === 1 || isSubmitting}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Précédent
            </Button>

            {currentStep < STEPS.length ? (
              <Button onClick={nextStep} disabled={!isStepValid()}>
                Suivant
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={!isStepValid() || isSubmitting}>
                {isSubmitting ? "Création..." : "Créer le contrat"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
