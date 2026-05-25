const STEPS = [
  {
    number: '01',
    title: 'Noppborttagare',
    description: 'Kör den lätt över tröjan. Nopporna försvinner på sekunder.',
  },
  {
    number: '02',
    title: 'Klädborste',
    description: 'Borstar bort ludd, hår och damm. Inga kemikalier behövs.',
  },
  {
    number: '03',
    title: 'Klart',
    description: 'Ditt favoritplagg ser nytt ut igen. Det tog fem minuter.',
  },
]

export function HowItWorks() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center text-foreground">
          Så enkelt är det
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {STEPS.map((step) => (
            <div key={step.number} className="text-center md:text-left">
              <span className="text-6xl font-bold text-border leading-none">{step.number}</span>
              <h3 className="mt-4 text-xl font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-muted leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
