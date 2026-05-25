import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { getProduct } from '@/lib/products'

export async function POST(req: NextRequest) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  if (!siteUrl) {
    return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 })
  }

  let body: { productId?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { productId } = body

  if (!productId) {
    return NextResponse.json({ error: 'Unknown productId' }, { status: 400 })
  }

  const product = getProduct(productId)
  if (!product) {
    return NextResponse.json({ error: 'Unknown productId' }, { status: 400 })
  }

  const stripePriceId = product.stripePriceId
  if (!stripePriceId) {
    return NextResponse.json({ error: 'Price not configured for this product' }, { status: 500 })
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card', 'klarna'],
      locale: 'sv',
      line_items: [{ price: stripePriceId, quantity: 1 }],
      success_url: `${siteUrl}/betalning/lyckad?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/betalning/avbruten`,
      metadata: { productId },
    })

    return NextResponse.json({ url: session.url })
  } catch {
    return NextResponse.json({ error: 'Checkout session could not be created' }, { status: 500 })
  }
}
