import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Integritetspolicy — KLAR',
  description: 'Hur KLAR hanterar dina personuppgifter.',
}

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-2">Integritetspolicy</h1>
      <p className="text-sm text-muted mb-8">Senast uppdaterad: maj 2025</p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Personuppgiftsansvarig</h2>
      <p className="text-foreground leading-relaxed">
        KLAR (org.nr: 556XXX-XXXX),{' '}
        <a
          href="mailto:hello@klarkit.se"
          className="underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          hello@klarkit.se
        </a>
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Vilka uppgifter vi samlar in</h2>
      <p className="text-foreground leading-relaxed">
        Vi samlar in namn, e-postadress och leveransadress i samband med köp — enbart för att
        kunna fullgöra din beställning. Vi samlar också in tekniska data (IP-adress,
        enhetstyp) för statistikändamål via webbanalys.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Varför vi behandlar dina uppgifter</h2>
      <ul className="space-y-2 text-foreground leading-relaxed">
        <li>
          <span className="font-medium">Orderhantering</span> — nödvändigt för att fullgöra
          köpeavtalet (rättslig grund: avtal).
        </li>
        <li>
          <span className="font-medium">Webbanalys</span> — anonymiserad statistik om
          sidvisningar för att förbättra upplevelsen (rättslig grund: berättigat intresse).
        </li>
      </ul>

      <h2 className="text-xl font-semibold mt-8 mb-3">Hur länge vi lagrar dina uppgifter</h2>
      <p className="text-foreground leading-relaxed">
        Orderdata sparas i 7 år i enlighet med bokföringslagen. Analysdata aggregeras och
        anonymiseras löpande och kopplas inte till enskilda användare.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Dina rättigheter</h2>
      <p className="text-foreground leading-relaxed">
        Du har rätt att begära tillgång till, rättelse eller radering av dina personuppgifter.
        Du har också rätt till dataportabilitet och rätt att invända mot behandling. Kontakta
        oss på{' '}
        <a
          href="mailto:hello@klarkit.se"
          className="underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          hello@klarkit.se
        </a>{' '}
        för att utöva dina rättigheter.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Cookies</h2>
      <p className="text-foreground leading-relaxed">
        Vi använder cookies för att lagra dina val och samla in anonym statistik. Läs mer i
        vår{' '}
        <Link
          href="/cookies"
          className="underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          cookiepolicy
        </Link>
        .
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Kontakt</h2>
      <p className="text-foreground leading-relaxed">
        Frågor om hur vi hanterar dina uppgifter? Skriv till{' '}
        <a
          href="mailto:hello@klarkit.se"
          className="underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          hello@klarkit.se
        </a>
        . Du kan också lämna klagomål till{' '}
        <a
          href="https://www.imy.se"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          Integritetsskyddsmyndigheten (IMY)
        </a>
        .
      </p>
    </div>
  )
}
