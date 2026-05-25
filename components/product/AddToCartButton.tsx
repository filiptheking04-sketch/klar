'use client'

import { useState } from 'react'
import { formatPrice } from '@/lib/utils'

type AddToCartButtonProps = {
  productId: string
  price: number
}

type CheckoutResponse = {
  url: string
}

export function AddToCartButton({ productId, price }: AddToCartButtonProps) {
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

  if (error) {
    return (
      <div className="flex flex-col gap-2">
        <button
          onClick={handleClick}
          className="w-full bg-foreground text-white font-medium py-4 px-6 rounded-xl hover:bg-foreground/90 transition-colors text-base"
        >
          Lägg i varukorgen — {formatPrice(price)}
        </button>
        <p className="text-sm text-red-600 text-center">Något gick fel, försök igen</p>
      </div>
    )
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="w-full bg-foreground text-white font-medium py-4 px-6 rounded-xl hover:bg-foreground/90 transition-colors text-base disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {loading ? 'Väntar...' : `Lägg i varukorgen — ${formatPrice(price)}`}
    </button>
  )
}

export default AddToCartButton
