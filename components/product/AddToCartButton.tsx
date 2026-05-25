'use client'

import { formatPrice } from '@/lib/utils'
import { useCheckout } from '@/lib/useCheckout'

type AddToCartButtonProps = {
  productId: string
  price: number
}

export function AddToCartButton({ productId, price }: AddToCartButtonProps) {
  const { loading, error, checkout } = useCheckout(productId)

  if (error) {
    return (
      <div className="flex flex-col gap-2">
        <button
          onClick={checkout}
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
      onClick={checkout}
      disabled={loading}
      className="w-full bg-foreground text-white font-medium py-4 px-6 rounded-xl hover:bg-foreground/90 transition-colors text-base disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {loading ? 'Väntar...' : `Lägg i varukorgen — ${formatPrice(price)}`}
    </button>
  )
}

export default AddToCartButton
