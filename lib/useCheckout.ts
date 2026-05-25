'use client'

import { useState } from 'react'

interface CheckoutResponse {
  url?: string
}

export function useCheckout(productId: string) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  async function checkout() {
    setLoading(true)
    setError(false)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      })
      if (!res.ok) throw new Error(`Checkout failed: ${res.status}`)
      const data: CheckoutResponse = await res.json()
      if (!data.url) throw new Error('Missing checkout URL')
      window.location.href = data.url
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return { loading, error, checkout }
}
