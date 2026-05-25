import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { Resend } from 'resend'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  const sig = req.headers.get('stripe-signature')
  if (!sig) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
  }

  const rawBody = await req.arrayBuffer()
  const buf = Buffer.from(rawBody)

  let event: ReturnType<typeof stripe.webhooks.constructEvent>
  try {
    event = stripe.webhooks.constructEvent(buf, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object

    const email = session.customer_details?.email
    const productId = session.metadata?.productId ?? ''
    const sessionId = session.id
    const fullName = session.customer_details?.name ?? null
    const firstName = fullName ? fullName.split(' ')[0] : 'du'

    if (!process.env.RESEND_API_KEY) {
      console.warn('RESEND_API_KEY not set — skipping order confirmation email')
    } else if (email) {
      const resend = new Resend(process.env.RESEND_API_KEY)
      const from = process.env.EMAIL_FROM ?? 'hello@klarkit.se'

      const productLabel =
        productId === 'starter-kit'
          ? 'KLAR Starter Kit'
          : productId === 'refill-2pack'
            ? 'Refill 2-pack'
            : productId === 'travel-kit'
              ? 'KLAR Travel Kit'
              : 'din beställning'

      try {
        await resend.emails.send({
          from,
          to: email,
          subject: `Tack för din beställning, ${firstName}!`,
          html: `<p>Hej ${firstName},</p>
<p>Tack för att du beställde ${productLabel}! Vi behandlar din beställning och skickar den inom 1 vardag.</p>
<p>Beställningsnummer: ${sessionId}</p>
<p>Har du frågor? Kontakta oss på <a href="mailto:hello@klarkit.se">hello@klarkit.se</a></p>
<p>KLAR</p>`,
        })
      } catch (err) {
        console.error('Order confirmation email failed', { sessionId, email, err })
        // Do not rethrow — Stripe must receive 200 to stop retrying
      }
    } else {
      console.warn('Order confirmation skipped: no customer email', { sessionId })
    }
  }

  return NextResponse.json({ received: true })
}
