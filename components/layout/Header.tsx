'use client'

import Link from 'next/link'
import { useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Om oss', href: '/om-oss' },
  { label: 'FAQ', href: '/fragor-och-svar' },
  { label: 'Kontakt', href: '/kontakt' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const hamburgerRef = useRef<HTMLButtonElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (menuOpen) {
      overlayRef.current?.focus()
    } else {
      hamburgerRef.current?.focus()
    }
  }, [menuOpen])

  return (
    <>
      <header className="sticky top-0 z-50 bg-surface border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

          {/* Mobile: hamburger */}
          <button
            ref={hamburgerRef}
            className="md:hidden p-2 -ml-2"
            onClick={() => setMenuOpen(true)}
            aria-label="Meny"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="font-semibold tracking-widest text-xl text-foreground absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
          >
            KLAR
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Cart icon (links to product page for MVP) */}
          <Link href="/produkter/starter-kit" aria-label="Starter Kit — se produkt" className="p-2 -mr-2">
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
              <path d="M6 2L3 6v14a2 2 0 002 2h12a2 2 0 002-2V6l-3-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3 6h16M15 10a4 4 0 01-8 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          ref={overlayRef}
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Meny"
          tabIndex={-1}
          className={cn('fixed inset-0 z-50 bg-surface flex flex-col')}
        >
          <div className="flex items-center justify-between px-4 h-16 border-b border-border">
            <Link href="/" className="font-semibold tracking-widest text-xl" onClick={() => setMenuOpen(false)}>
              KLAR
            </Link>
            <button onClick={() => setMenuOpen(false)} aria-label="Stäng meny" className="p-2 -mr-2">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <path d="M1 1L21 21M21 1L1 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
          <nav className="flex flex-col p-6 gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-2xl font-medium text-foreground"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/produkter/starter-kit"
              className="text-2xl font-medium text-foreground"
              onClick={() => setMenuOpen(false)}
            >
              Beställ kit
            </Link>
          </nav>
        </div>
      )}
    </>
  )
}
