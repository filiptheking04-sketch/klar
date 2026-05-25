import { Button } from '@/components/shared/Button'
import { CountdownTimer } from '@/components/shared/CountdownTimer'

export function HeroBanner() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center gap-12 md:gap-16">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground leading-tight text-balance">
              Få dina favoritplagg att se nya ut igen.
            </h1>
            <p className="mt-6 text-lg text-muted leading-relaxed max-w-xl mx-auto md:mx-0">
              KLAR är ett komplett klädvårdskit som tar bort noppor, ludd och djurhår på några minuter. Perfekt för ylletröjor, svarta kläder och husdjursägare.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <Button href="/produkter/starter-kit" variant="primary" size="lg">
                Beställ ditt kit — 449 kr
              </Button>
              <Button href="#kit" variant="secondary" size="lg">
                Se vad som ingår <span aria-hidden="true">↓</span>
              </Button>
            </div>
            <div className="mt-4">
              <CountdownTimer unitsRemaining={186} launchPrice={449} />
            </div>
          </div>

          <div className="flex-1 flex justify-center md:justify-end">
            <div
              className="w-full max-w-sm md:max-w-md aspect-square rounded-3xl bg-surface border border-border flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="text-muted text-sm">Produktbild</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroBanner
