import { HeroBanner } from '@/components/home/HeroBanner'
import { TrustBar } from '@/components/home/TrustBar'
import { ProblemSection } from '@/components/home/ProblemSection'
import { ProductShowcase } from '@/components/home/ProductShowcase'
import { HowItWorks } from '@/components/home/HowItWorks'
import { BeforeAfter } from '@/components/home/BeforeAfter'
import { ReviewsSection } from '@/components/home/ReviewsSection'
import { UpsellGrid } from '@/components/home/UpsellGrid'

export default function Home() {
  return (
    <>
      <HeroBanner />
      <TrustBar />
      <ProblemSection />
      <ProductShowcase />
      <HowItWorks />
      <BeforeAfter />
      <ReviewsSection />
      <UpsellGrid />
    </>
  )
}
