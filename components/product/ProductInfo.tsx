import { type Product, getActivePrice } from '@/lib/products'
import { formatPrice } from '@/lib/utils'
import { StarRating } from '@/components/shared/StarRating'
import { CountdownTimer } from '@/components/shared/CountdownTimer'
import { AddToCartButton } from '@/components/product/AddToCartButton'

type ProductInfoProps = {
  product: Product
}

export function ProductInfo({ product }: ProductInfoProps) {
  const activePrice = getActivePrice(product)

  return (
    <div className="flex flex-col gap-6">
      {/* Brand */}
      <p className="text-xs font-semibold uppercase tracking-widest text-muted">KLAR</p>

      {/* Title */}
      <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground leading-snug">
        {product.nameLong}
      </h1>

      {/* Stars */}
      <StarRating rating={4.8} count={127} />

      {/* Price */}
      <div className="flex flex-col gap-1">
        {product.launchActive ? (
          <div className="flex items-baseline gap-3">
            <s className="text-lg text-muted font-normal">{formatPrice(product.compareAtPrice)}</s>
            <span className="text-2xl font-bold text-foreground">{formatPrice(product.launchPrice)}</span>
          </div>
        ) : (
          <span className="text-2xl font-bold text-foreground">{formatPrice(product.price)}</span>
        )}
        <p className="text-xs text-muted">inkl. moms</p>
      </div>

      {/* Launch countdown */}
      {product.launchActive && (
        <CountdownTimer unitsRemaining={186} launchPrice={product.launchPrice} />
      )}

      {/* USP bullets */}
      <ul className="flex flex-col gap-2">
        {product.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2 text-sm text-foreground">
            <span className="text-foreground font-medium mt-0.5 flex-shrink-0">✓</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <AddToCartButton productId={product.id} price={activePrice} />

      {/* Shipping note */}
      <p className="text-xs text-muted text-center">
        Fri frakt | Leverans 2–4 vardagar | 30 dagars öppet köp
      </p>
    </div>
  )
}

export default ProductInfo
