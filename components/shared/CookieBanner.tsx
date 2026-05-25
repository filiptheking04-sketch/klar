'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const acceptRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const consent = localStorage.getItem('klar-cookie-consent')
    if (!consent) {
      setVisible(true)
      setTimeout(() => acceptRef.current?.focus(), 100)
    }
  }, [])

  function accept() {
    localStorage.setItem('klar-cookie-consent', 'accepted')
    setVisible(false)
  }

  function decline() {
    localStorage.setItem('klar-cookie-consent', 'declined')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className={cn(
      'fixed bottom-0 left-0 right-0 z-50 p-4',
      'sm:p-6 md:left-auto md:right-6 md:bottom-6 md:max-w-sm',
    )}>
      <div className="bg-surface border border-border rounded-2xl shadow-lg p-5">
        <p className="text-sm text-muted leading-relaxed mb-4">
          Vi använder cookies för att förbättra din upplevelse.{' '}
          <Link
            href="/cookies"
            className="text-foreground underline underline-offset-2 hover:no-underline"
          >
            Läs mer
          </Link>
          .
        </p>
        <div className="flex gap-3">
          <button
            ref={acceptRef}
            type="button"
            onClick={accept}
            className="flex-1 bg-foreground text-white text-sm font-medium py-2.5 rounded-xl hover:bg-foreground/90 transition-colors"
          >
            Acceptera
          </button>
          <button
            type="button"
            onClick={decline}
            className="flex-1 border border-border text-foreground text-sm font-medium py-2.5 rounded-xl hover:bg-border transition-colors"
          >
            Avböj
          </button>
        </div>
      </div>
    </div>
  )
}

export default CookieBanner
