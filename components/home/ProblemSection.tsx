const PAIN_POINTS = [
  {
    title: 'Noppor förstör ylletröjan',
    description:
      'Dina ylletröjor och kashmirplagg noppras upp och ser gamla ut — fast de fortfarande är bra.',
  },
  {
    title: 'Ludd och djurhår överallt',
    description:
      'Svarta kläder och husdjur är en dålig kombination. Det fastnar hår på allt.',
  },
  {
    title: 'Kläder tappar sin lyster',
    description:
      'De ser inte ut som när du köpte dem, fast de knappt är använda.',
  },
]

export function ProblemSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center text-foreground">
          Känner du igen dig?
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PAIN_POINTS.map((point) => (
            <div
              key={point.title}
              className="bg-surface border border-border rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold text-foreground">{point.title}</h3>
              <p className="mt-3 text-muted leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProblemSection
