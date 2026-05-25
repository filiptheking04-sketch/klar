export function BeforeAfter() {
  return (
    <section className="bg-surface py-16 md:py-24 border-y border-border">
      <h2 className="sr-only">Skillnaden är tydlig</h2>
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-border">
          <div className="flex">
            <div className="flex-1 aspect-video bg-background flex flex-col items-center justify-center gap-3 p-8">
              <span className="text-xs font-semibold tracking-widest text-muted uppercase">Innan</span>
              <div className="w-16 h-1 bg-border rounded-full" />
              <span className="text-sm text-muted text-center">Noppor och ludd synliga</span>
            </div>

            <div className="w-px bg-border relative flex items-center justify-center">
              <div className="absolute w-8 h-8 rounded-full bg-surface border border-border flex items-center justify-center z-10 shadow-sm">
                <span className="text-xs font-medium text-muted" aria-hidden="true">↔</span>
              </div>
            </div>

            <div className="flex-1 aspect-video bg-surface flex flex-col items-center justify-center gap-3 p-8">
              <span className="text-xs font-semibold tracking-widest text-muted uppercase">Efter</span>
              <div className="w-16 h-1 bg-border rounded-full" />
              <span className="text-sm text-muted text-center">Rent, mjukt, som nytt</span>
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-muted text-sm">
          Samma tröja. Samma dag. Skillnaden är KLAR.
        </p>
      </div>
    </section>
  )
}

export default BeforeAfter
