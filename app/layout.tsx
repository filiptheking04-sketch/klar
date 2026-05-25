import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import './globals.css'

export const metadata: Metadata = {
  title: 'KLAR — Komplett klädvårdskit',
  description: 'Få dina favoritplagg att se nya ut igen.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sv" className={GeistSans.variable}>
      <body>{children}</body>
    </html>
  )
}
