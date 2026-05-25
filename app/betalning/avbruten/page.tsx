import type { Metadata } from 'next'
import { Button } from '@/components/shared/Button'

export const metadata: Metadata = {
  title: 'Betalning avbruten — KLAR',
}

export default function PaymentCancelledPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-md w-full text-center">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-full bg-surface border border-border flex items-center justify-center">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-foreground"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight mb-4">
          Betalningen avbröts
        </h1>

        <p className="text-muted mb-10">
          Inget debiterades. Du kan försöka igen när du vill.
        </p>

        <Button href="/produkter/starter-kit" variant="primary">
          Tillbaka till produktsidan
        </Button>
      </div>
    </div>
  )
}
