'use client'

import { formatPrice } from '@/lib/utils'
import { useCheckout } from '@/lib/useCheckout'

type StickyAddToCartProps = {
  productId: string
  productName: string
  price: number
}

export function StickyAddToCart({ productId, productName, price }: StickyAddToCartProps) {
  const { loading, error, checkout } = useCheckout(productId)

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-surface border-t border-border"
      style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
    >
      <div className="px-4 pt-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-foreground truncate">{productName}</p>
          <p className="text-xs text-muted">{formatPrice(price)}</p>
        </div>
        <button
          onClick={checkout}
          disabled={loading}
          className="flex-shrink-0 bg-foreground text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-foreground/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
        >
          {loading ? 'Väntar...' : 'Lägg i varukorgen'}
        </button>
      </div>
      {error && (
        <p className="px-4 pt-1 text-xs text-red-600 text-right">Något gick fel, försök igen</p>
      )}
    </div>
  )
}

export default StickyAddToCart
