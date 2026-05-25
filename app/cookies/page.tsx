import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cookiepolicy — KLAR',
  description: 'Information om hur KLAR använder cookies.',
}

export default function CookiePolicyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">Cookiepolicy</h1>

      <h2 className="text-xl font-semibold mt-8 mb-3">Vad är cookies?</h2>
      <p className="text-foreground leading-relaxed">
        Cookies är små textfiler som sparas i din webbläsare när du besöker en webbplats. De
        används för att komma ihåg dina inställningar, förbättra din upplevelse och samla in
        anonym statistik om hur webbplatsen används.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Vilka cookies använder vi?</h2>

      <p className="text-sm font-medium text-muted mb-2 mt-4">Nödvändiga cookies</p>
      <div className="border border-border rounded-md overflow-hidden mb-6">
        <table className="w-full text-sm text-left">
          <thead className="bg-background border-b border-border">
            <tr>
              <th className="px-4 py-3 font-medium text-foreground">Namn</th>
              <th className="px-4 py-3 font-medium text-foreground">Syfte</th>
              <th className="px-4 py-3 font-medium text-foreground">Utgår</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            <tr>
              <td className="px-4 py-3 text-foreground font-mono text-xs">klar-cookie-consent</td>
              <td className="px-4 py-3 text-muted">Lagrar ditt val i cookiebannern</td>
              <td className="px-4 py-3 text-muted">1 år</td>
            </tr>
            <tr>
              <td className="px-4 py-3 text-foreground font-mono text-xs">klar-bar-dismissed</td>
              <td className="px-4 py-3 text-muted">Lagrar om du stängt informationsbannern</td>
              <td className="px-4 py-3 text-muted">Session</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-sm font-medium text-muted mb-2">Analyticscookies</p>
      <p className="text-foreground leading-relaxed">
        Vi använder Vercel Analytics för anonymiserad statistik om sidvisningar. Inga
        personuppgifter kopplas till dessa data och de delas inte med tredje part för
        marknadsföring.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Hur hanterar du dina cookies?</h2>
      <p className="text-foreground leading-relaxed mb-4">
        Du kan när som helst radera eller blockera cookies via din webbläsares inställningar:
      </p>
      <ul className="space-y-2 text-foreground leading-relaxed mb-4">
        <li>
          <span className="font-medium">Chrome:</span> Inställningar → Sekretess och säkerhet →
          Cookies och annan webbplatsdata.
        </li>
        <li>
          <span className="font-medium">Safari:</span> Inställningar → Integritet → Hantera
          webbplatsdata.
        </li>
        <li>
          <span className="font-medium">Firefox:</span> Inställningar → Sekretess och säkerhet →
          Cookies och webbplatsdata.
        </li>
      </ul>
      <p className="text-foreground leading-relaxed">
        Du kan ändra ditt val när som helst via cookiebannern på vår webbplats.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-3">Kontakt</h2>
      <p className="text-foreground leading-relaxed">
        Frågor om vår cookieanvändning?{' '}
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
