import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import './globals.css'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CookieBanner } from '@/components/shared/CookieBanner'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://klarkit.se'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'KLAR — Komplett klädvårdskit',
  description:
    'Få dina favoritplagg att se nya ut igen. KLAR är ett komplett klädvårdskit som tar bort noppor, ludd och djurhår på några minuter.',
  openGraph: {
    type: 'website',
    locale: 'sv_SE',
    siteName: 'KLAR',
    title: 'KLAR — Komplett klädvårdskit',
    description:
      'Få dina favoritplagg att se nya ut igen. KLAR är ett komplett klädvårdskit som tar bort noppor, ludd och djurhår på några minuter.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'KLAR — Komplett klädvårdskit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'KLAR — Komplett klädvårdskit',
    description: 'Få dina favoritplagg att se nya ut igen.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
  },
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
