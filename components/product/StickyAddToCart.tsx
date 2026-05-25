'use client'

import { useState } from 'react'
import { formatPrice } from '@/lib/utils'

type StickyAddToCartProps = {
  productId: string
  productName: string
  price: number
}

type CheckoutResponse = {
  url: string
}

export function StickyAddToCart({ productId, productName, price }: StickyAddToCartProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  async function handleClick() {
    setLoading(true)
    setError(false)

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      })

      if (!res.ok) {
        throw new Error(`Checkout failed: ${res.status}`)
      }

      const data: CheckoutResponse = await res.json()
      window.location.href = data.url
    } catch {
      setError(true)
      setLoading(false)
    }
  }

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
          onClick={handleClick}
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
