import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Kontakt — KLAR',
  description: 'Kontakta KLAR klädvårdskit.',
}

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-8">Kontakt</h1>

      <p className="text-foreground leading-relaxed mb-2">
        Vi svarar på alla frågor inom 24 timmar på vardagar. Skriv till oss på svenska eller
        engelska.
      </p>

      <p className="mb-10 text-foreground">
        E-post:{' '}
        <a
          href="mailto:hello@klarkit.se"
          className="underline underline-offset-4 hover:opacity-70 transition-opacity"
        >
          hello@klarkit.se
        </a>
      </p>

      {/* MVP contact form — needs a real Formspree endpoint before going live */}
      <form
        method="POST"
        action="https://formspree.io/f/PLACEHOLDER"
        className="space-y-6"
      >
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">
            Namn
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full border border-border rounded-md px-4 py-2.5 text-sm text-foreground bg-background placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-foreground"
            placeholder="Ditt namn"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
            E-post
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full border border-border rounded-md px-4 py-2.5 text-sm text-foreground bg-background placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-foreground"
            placeholder="din@epost.se"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1">
            Meddelande
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className="w-full border border-border rounded-md px-4 py-2.5 text-sm text-foreground bg-background placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-foreground resize-y"
            placeholder="Berätta vad du undrar..."
          />
        </div>

        <button
          type="submit"
          className="bg-foreground text-background text-sm font-medium px-6 py-3 rounded-md hover:opacity-80 transition-opacity"
        >
          Skicka meddelande
        </button>
      </form>
    </div>
  )
}
