import type { Metadata } from 'next'
import { Button } from '@/components/shared/Button'

export const metadata: Metadata = {
  title: 'Beställning bekräftad — KLAR',
}

export default function OrderSuccessPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full text-center">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-full bg-foreground flex items-center justify-center">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight mb-4">
          Tack för din beställning!
        </h1>

        <p className="text-muted mb-3">
          Vi behandlar din order och skickar den inom 1 vardag. Du får en bekräftelse via e-post.
        </p>

        <p className="text-muted mb-10">
          Förvänta dig leverans inom 2–4 vardagar med spårning via e-post.
        </p>

        <Button href="/" variant="secondary">
          Tillbaka till startsidan
        </Button>
      </div>
    </div>
  )
}
