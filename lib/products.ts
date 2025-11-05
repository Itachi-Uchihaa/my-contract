export interface Product {
  id: string
  name: string
  description: string
  priceInCents: number
  credits: number
  stripeProductId: string
}

// Source of truth for all credit packages
export const PRODUCTS: Product[] = [
  {
    id: "starter-pack",
    name: "Starter",
    description: "Parfait pour tester le service",
    priceInCents: 900, // 9€
    credits: 3,
    stripeProductId: "prod_TEzuvIOdBGepae",
  },
  {
    id: "pro-pack",
    name: "Pro",
    description: "Pour les vendeurs réguliers",
    priceInCents: 2400, // 24€
    credits: 10,
    stripeProductId: "prod_TEzuV8hIP70sAn",
  },
  {
    id: "business-pack",
    name: "Business",
    description: "Pour les professionnels",
    priceInCents: 4900, // 49€
    credits: 25,
    stripeProductId: "prod_TEzuwE15yFIjx2",
  },
]

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}
