import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Frakt och retur — KLAR',
  description: 'Information om frakt, leverans och retur för KLAR klädvårdskit.',
}

export default function ShippingReturnsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">Frakt och retur</h1>

      <h2 className="text-xl font-semibold mt-8 mb-3">Frakt</h2>
      <ul className="space-y-2 text-foreground leading-relaxed list-none">
        <li>
          <span className="font-medium">Standardfrakt:</span> 49 SEK — 2–4 vardagar via PostNord
          / DHL med spårning.
        </li>
        <li>
          <span className="font-medium">Fri frakt:</span> på beställningar över 399 SEK.
        </li>
        <li>
          <span className="font-medium">Spårning:</span> en spårningslänk skickas via e-post
          direkt när paketet är avsänt.
        </li>
        <li>
          <span className="font-medium">Behandlingstid:</span> 1 vardag. Beställningar lagda
          före 12:00 skickas samma dag.
        </li>
        <li>
          <span className="font-medium">Leveransländer:</span> Sverige. Internationellt på
          förfrågan — skriv till{' '}
          <a
            href="mailto:hello@klarkit.se"
            className="underline underline-offset-4 hover:opacity-70 transition-opacity"
          >
            hello@klarkit.se
          </a>
          .
        </li>
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-3">Öppet köp och retur</h2>
      <ul className="space-y-2 text-foreground leading-relaxed list-none">
        <li>
          <span className="font-medium">30 dagars öppet köp</span> — lagen kräver 14 dagar, vi
          ger dig dubbelt så lång tid.
        </li>
        <li>Produkten ska vara i originalskick och i originalförpackning.</li>
        <li>
          Kontakta oss på{' '}
          <a
            href="mailto:hello@klarkit.se"
            className="underline underline-offset-4 hover:opacity-70 transition-opacity"
          >
            hello@klarkit.se
          </a>{' '}
          för att få en retursedel.
        </li>
        <li>Återbetalning sker inom 5 vardagar efter att vi mottagit returen.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-3">Ångerrätt</h2>
      <p className="text-foreground leading-relaxed">
        Enligt distansavtalslagen har du rätt att ångra ditt köp inom 14 dagar från det att du
        mottagit varan. Vi erbjuder 30 dagars öppet köp, vilket ger dig mer tid än lagen kräver.
      </p>
    </div>
  )
}
