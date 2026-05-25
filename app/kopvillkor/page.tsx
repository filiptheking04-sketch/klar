import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Köpvillkor — KLAR',
  description: 'Köpvillkor för KLAR klädvårdskit.',
}

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">Köpvillkor</h1>
      <p className="text-sm text-muted mb-8">Senast uppdaterad: maj 2025</p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Om oss</h2>
      <p className="text-foreground leading-relaxed">
        KLAR (org.nr: 556XXX-XXXX) är ett svenskt företag som säljer klädvårdsprodukter direkt
        till konsumenter via klarkit.se. Kontakt:{' '}
        <a
          href="mailto:hello@klarkit.se"
          className="underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          hello@klarkit.se
        </a>
        .
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Beställning och avtal</h2>
      <p className="text-foreground leading-relaxed">
        En beställning utgör ett bindande avtal när du slutfört köpet. En orderbekräftelse
        skickas till din e-postadress och bekräftar att vi accepterat din beställning.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Priser</h2>
      <p className="text-foreground leading-relaxed">
        Alla priser anges i svenska kronor (SEK) inklusive 25 % moms om inget annat anges.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Betalning</h2>
      <p className="text-foreground leading-relaxed">
        Vi accepterar betalning via Stripe, Klarna, Visa och Mastercard. Betalningen hanteras
        säkert av respektive betalleverantör.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Leverans</h2>
      <p className="text-foreground leading-relaxed">
        Leveransinformation och fraktkostnader framgår av vår{' '}
        <Link
          href="/frakt-och-retur"
          className="underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          frakt- och returpolicy
        </Link>
        .
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Ångerrätt och retur</h2>
      <p className="text-foreground leading-relaxed">
        Vi erbjuder 30 dagars öppet köp. Se vår{' '}
        <Link
          href="/frakt-och-retur"
          className="underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          frakt- och returpolicy
        </Link>{' '}
        för fullständig information om hur du returnerar en vara.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Reklamation</h2>
      <p className="text-foreground leading-relaxed">
        Du har 3 års reklamationsrätt enligt konsumentköplagen. Om din produkt är felaktig
        eller skadad vid leverans — kontakta oss på{' '}
        <a
          href="mailto:hello@klarkit.se"
          className="underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          hello@klarkit.se
        </a>{' '}
        så löser vi det.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Tvister</h2>
      <p className="text-foreground leading-relaxed">
        Dessa villkor lyder under svensk lag. Tvister prövas i första hand av{' '}
        <a
          href="https://www.arn.se"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          Allmänna reklamationsnämnden (ARN)
        </a>{' '}
        eller svensk allmän domstol.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Kontakt</h2>
      <p className="text-foreground leading-relaxed">
        Frågor om dessa villkor?{' '}
        <a
          href="mailto:hello@klarkit.se"
          className="underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          hello@klarkit.se
        </a>
      </p>
    </div>
  )
}
