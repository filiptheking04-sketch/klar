import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProduct, getActivePrice } from '@/lib/products'
import { ProductGallery } from '@/components/product/ProductGallery'
import { ProductInfo } from '@/components/product/ProductInfo'
import { KitContents } from '@/components/product/KitContents'
import { TrustBadges } from '@/components/product/TrustBadges'
import { ProductAccordion } from '@/components/product/ProductAccordion'
import { StickyAddToCart } from '@/components/product/StickyAddToCart'
import { ReviewsSection } from '@/components/home/ReviewsSection'
import { UpsellGrid } from '@/components/home/UpsellGrid'

export const metadata: Metadata = {
  title: 'KLAR Starter Kit — Komplett klädvårdskit',
  description:
    'Ta bort noppor, ludd och djurhår på några minuter. Noppborttagare, klädborste och resevält i ett snyggt kit. 449 kr — fri frakt.',
}

export default function StarterKitPage() {
  const product = getProduct('starter-kit')
  if (!product) notFound()

  const activePrice = getActivePrice(product)

  return (
    <>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <nav aria-label="Brödsmula" className="mb-8">
          <ol className="flex items-center gap-2 text-sm text-muted">
            <li>
              <Link href="/" className="hover:text-foreground transition-colors">
                Hem
              </Link>
            </li>
            <li aria-hidden="true" className="select-none">
              /
            </li>
            <li>
              <Link href="/produkter" className="hover:text-foreground transition-colors">
                Produkter
              </Link>
            </li>
            <li aria-hidden="true" className="select-none">
              /
            </li>
            <li className="text-foreground font-medium" aria-current="page">
              KLAR Starter Kit
            </li>
          </ol>
        </nav>

        {/* Main 2-col layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: Gallery */}
          <div className="md:sticky md:top-6">
            <ProductGallery images={product.images} productName={product.nameLong} />
          </div>

          {/* Right: Info + content */}
          <div className="flex flex-col gap-8">
            <ProductInfo product={product} />
            <KitContents contents={product.contents} />
            <TrustBadges />
            <ProductAccordion />
          </div>
        </div>
      </div>

      {/* Reviews */}
      <ReviewsSection />

      {/* Upsell */}
      <UpsellGrid />

      {/* Mobile sticky CTA */}
      <StickyAddToCart
        productId={product.id}
        productName={product.name}
        price={activePrice}
      />
    </>
  )
}
