export type Product = {
  id: string
  slug: string
  name: string
  nameLong: string
  tagline: string
  price: number
  compareAtPrice: number
  launchPrice: number
  launchActive: boolean
  launchUnitsTotal: number
  stripePriceId: string
  images: string[]
  contents: { icon: string; name: string; description: string }[]
  bullets: string[]
}

export const PRODUCTS: Record<string, Product> = {
  'starter-kit': {
    id: 'starter-kit',
    slug: 'starter-kit',
    name: 'KLAR Starter Kit',
    nameLong: 'Starter Kit — Komplett klädvårdskit',
    tagline: 'Komplett klädvårdskit för ylletröjor, svarta kläder och husdjursägare',
    price: 549,
    compareAtPrice: 549,
    launchPrice: 449,
    launchActive: true,
    launchUnitsTotal: 200,
    stripePriceId: process.env.STRIPE_PRICE_ID_STARTER_KIT ?? '',
    images: [
      '/images/starter-kit-1.jpg',
      '/images/starter-kit-2.jpg',
      '/images/starter-kit-3.jpg',
      '/images/starter-kit-4.jpg',
    ],
    contents: [
      {
        icon: 'shaver',
        name: 'Laddningsbar noppborttagare',
        description: 'USB-C, upp till 60 min batteritid',
      },
      {
        icon: 'brush',
        name: 'Klädborste i naturhår',
        description: 'Tar bort ludd och djurhår utan kemikalier',
      },
      {
        icon: 'roller',
        name: 'Kompakt resevält',
        description: '3 startark ingår, 60 mm standard',
      },
      {
        icon: 'pouch',
        name: 'Förvaringspåse i mjuk textil',
        description: 'Håller ihop kitet snyggt i lådan',
      },
    ],
    bullets: [
      'Tar bort noppor och ludd på sekunder',
      'Fungerar på ull, kaschmir, fleece och bomull',
      'Perfekt om du har husdjur',
      'USB-C laddningsbar — inga engångsbatterier',
      'Snygg förvaringspåse ingår',
    ],
  },
  'refill-2pack': {
    id: 'refill-2pack',
    slug: 'refill-2pack',
    name: 'Refill 2-pack',
    nameLong: 'Refillrullar 2-pack',
    tagline: 'Påfyllning för resevälten i KLAR-kitet',
    price: 99,
    compareAtPrice: 99,
    launchPrice: 99,
    launchActive: false,
    launchUnitsTotal: 0,
    stripePriceId: process.env.STRIPE_PRICE_ID_REFILL_2PACK ?? '',
    images: ['/images/refill-1.jpg'],
    contents: [],
    bullets: [
      '2 ersättningsrullar (60 mm)',
      'Kompatibel med alla standard lint rollers',
      'Miljövänligare än engångsprodukter',
    ],
  },
  'travel-kit': {
    id: 'travel-kit',
    slug: 'travel-kit',
    name: 'Travel Kit',
    nameLong: 'Travel Kit — Kompakt klädvård för resan',
    tagline: 'Klädborste och resevält i ett litet kit',
    price: 249,
    compareAtPrice: 249,
    launchPrice: 249,
    launchActive: false,
    launchUnitsTotal: 0,
    stripePriceId: process.env.STRIPE_PRICE_ID_TRAVEL_KIT ?? '',
    images: ['/images/travel-kit-1.jpg'],
    contents: [],
    bullets: [
      'Klädborste i naturhår',
      'Kompakt resevält med 3 startark',
      'Liten nog för handbagage',
    ],
  },
}

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS[slug]
}

export function getActivePrice(product: Product): number {
  return product.launchActive ? product.launchPrice : product.price
}

export const FREE_SHIPPING_THRESHOLD = 399
