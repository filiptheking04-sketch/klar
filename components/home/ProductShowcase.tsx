import { Button } from '@/components/shared/Button'
import { getProduct } from '@/lib/products'

export function ProductShowcase() {
  const product = getProduct('starter-kit')

  return (
    <section id="kit" className="bg-surface py-16 md:py-24 border-y border-border">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center text-foreground">
          Allt du behöver. I ett kit.
        </h2>

        <div className="mt-12 flex flex-col md:flex-row gap-12 md:gap-16 items-center">
          <div className="flex-1 flex justify-center">
            <div
              className="w-full max-w-sm aspect-square rounded-2xl bg-background border border-border flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="text-muted text-sm">Produktbild</span>
            </div>
          </div>

          <div className="flex-1">
            {product && (
              <>
                <ul className="space-y-4">
                  {product.contents.map((item) => (
                    <li key={item.name} className="flex gap-4">
                      <div className="mt-0.5 w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center flex-shrink-0">
                        <span className="text-xs text-muted">✓</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="text-sm text-muted mt-0.5">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <Button href="/produkter/starter-kit" variant="primary" size="lg">
                    Beställ ditt kit — 449 kr
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase
