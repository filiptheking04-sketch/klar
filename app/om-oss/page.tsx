import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Om oss — KLAR',
  description: 'KLAR är ett klädvårdskit designat för dig som vill att dina favoritplagg ska hålla längre.',
}

const values = [
  {
    title: 'Hållbarhet',
    body: 'Vi tror att det bästa för miljön är att ta hand om det du redan har, inte att köpa nytt.',
  },
  {
    title: 'Enkelhet',
    body: 'Ett kit. Fyra verktyg. Allt du behöver och inget du inte behöver.',
  },
  {
    title: 'Kvalitet',
    body: 'Produkterna i KLAR-kitet är noggrant valda för att hålla länge och fungera väl.',
  },
]

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">Om KLAR</h1>

      <div className="space-y-4 leading-relaxed text-foreground mb-12">
        <p>
          KLAR startades med en enkel övertygelse: bra kläder förtjänar bättre vård.
        </p>
        <p>
          Vi tröttnade på att se kvalitetsplagg gå till tidens tand — noppade ylletröjor,
          kattrådsöverdragna svarta byxor och favoritjackor som bara ser lite slitna ut. Inte
          för att de är gamla. Utan för att vi inte haft rätt verktyg.
        </p>
        <p>
          KLAR är ett komplett kit för dig som vill att dina favoritplagg ska hålla längre och
          alltid se fräscha ut. Allt du behöver, i ett snyggt paket.
        </p>
      </div>

      <div className="border-t border-border pt-10 mb-12">
        <h2 className="text-xl font-semibold mb-6">Våra värderingar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {values.map((v) => (
            <div key={v.title}>
              <h3 className="font-semibold text-foreground mb-2">{v.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{v.body}</p>
            </div>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted">
        Frågor?{' '}
        <a
          href="mailto:hello@klarkit.se"
          className="text-foreground underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          Hör av dig till hello@klarkit.se
        </a>
      </p>
    </div>
  )
}
