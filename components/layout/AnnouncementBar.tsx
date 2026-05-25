'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

export function AnnouncementBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const dismissed = localStorage.getItem('klar-bar-dismissed')
    if (!dismissed) setVisible(true)
  }, [])

  function dismiss() {
    localStorage.setItem('klar-bar-dismissed', '1')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className={cn('relative flex items-center justify-center bg-foreground text-white text-xs py-2.5 px-10')}>
      <span>Fri frakt på beställningar över 399 kr 🇸🇪</span>
      <button
        onClick={dismiss}
        aria-label="Stäng"
        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 transition-opacity"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  )
}
