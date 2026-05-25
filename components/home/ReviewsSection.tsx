import { StarRating } from '@/components/shared/StarRating'

const REVIEWS = [
  {
    name: 'Anna K.',
    city: 'Stockholm',
    rating: 5,
    body: 'Tröjan som legat längst bak i garderoben i två år ser helt ny ut. Galet bra produkt.',
  },
  {
    name: 'Marcus L.',
    city: 'Göteborg',
    rating: 5,
    body: 'Har två katter och bär nästan alltid svart. Det här kitet har förändrat mitt liv, inte dramatiserar. Borsten tar upp allt hår på några sekunder.',
  },
  {
    name: 'Johanna W.',
    city: 'Malmö',
    rating: 4,
    body: 'Noppborttagaren är riktigt bra. Gav ett kit till min mamma och hon ringde direkt för att berätta hur nöjd hon var.',
  },
]

export function ReviewsSection() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          <StarRating rating={4.8} count={127} />
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Vad kunderna säger
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="bg-surface border border-border rounded-xl p-6 flex flex-col gap-4"
            >
              <StarRating rating={review.rating} size="sm" />
              <p className="text-foreground leading-relaxed flex-1">"{review.body}"</p>
              <div>
                <p className="text-sm font-medium text-foreground">{review.name}</p>
                <p className="text-xs text-muted">{review.city}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ReviewsSection
