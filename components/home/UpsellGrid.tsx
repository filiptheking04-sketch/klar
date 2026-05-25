import Link from 'next/link'
import { getProduct, getActivePrice } from '@/lib/products'
import { formatPrice } from '@/lib/utils'

const UPSELL_SLUGS = ['travel-kit', 'refill-2pack'] as const

export function UpsellGrid() {
  const products = UPSELL_SLUGS.map((slug) => getProduct(slug)).filter(Boolean)

  return (
    <section className="bg-surface py-16 md:py-24 border-t border-border">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center text-foreground">
          Komplettera ditt kit
        </h2>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => {
            if (!product) return null
            const price = getActivePrice(product)
            return (
              <Link
                key={product.id}
                href={`/produkter/${product.slug}`}
                className="group bg-background border border-border rounded-xl overflow-hidden hover:border-foreground/30 transition-colors"
              >
                <div className="aspect-square bg-surface flex items-center justify-center border-b border-border" aria-hidden="true">
                  <span className="text-muted text-sm">Produktbild</span>
                </div>
                <div className="p-5">
                  <p className="font-medium text-foreground group-hover:underline underline-offset-2">
                    {product.name}
                  </p>
                  <p className="mt-1 text-sm text-muted">{product.tagline}</p>
                  <p className="mt-3 text-foreground font-semibold">{formatPrice(price)}</p>
                </div>
              </Link>
            )
          })}

          <div className="bg-background border border-border border-dashed rounded-xl p-5 flex flex-col items-center justify-center text-center gap-2 min-h-48">
            <p className="font-medium text-foreground">Kashmirkam</p>
            <p className="text-sm text-muted">Kommer snart</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default UpsellGrid
