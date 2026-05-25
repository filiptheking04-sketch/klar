import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { getProduct } from '@/lib/products'

const PRICE_ID_MAP: Record<string, string | undefined> = {
  'starter-kit': process.env.STRIPE_PRICE_ID_STARTER_KIT,
  'refill-2pack': process.env.STRIPE_PRICE_ID_REFILL_2PACK,
  'travel-kit': process.env.STRIPE_PRICE_ID_TRAVEL_KIT,
}

export async function POST(req: NextRequest) {
  let body: { productId?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { productId } = body

  if (!productId || !getProduct(productId)) {
    return NextResponse.json({ error: 'Unknown productId' }, { status: 400 })
  }

  const stripePriceId = PRICE_ID_MAP[productId]
  if (!stripePriceId) {
    return NextResponse.json({ error: 'Price not configured' }, { status: 500 })
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card', 'klarna'],
      locale: 'sv',
      line_items: [{ price: stripePriceId, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL}/betalning/lyckad?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL}/betalning/avbruten`,
      metadata: { productId },
    })

    return NextResponse.json({ url: session.url })
  } catch {
    return NextResponse.json({ error: 'Checkout session could not be created' }, { status: 500 })
  }
}
