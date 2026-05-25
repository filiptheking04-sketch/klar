import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import './globals.css'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CookieBanner } from '@/components/shared/CookieBanner'

export const metadata: Metadata = {
  title: 'KLAR — Komplett klädvårdskit',
  description: 'Få dina favoritplagg att se nya ut igen. KLAR är ett komplett klädvårdskit som tar bort noppor, ludd och djurhår på några minuter.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sv" className={GeistSans.variable}>
      <body className="bg-background text-foreground antialiased">
        <CookieBanner />
        <AnnouncementBar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
