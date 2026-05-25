import Link from 'next/link'

const FOOTER_LINKS = {
  shop: [
    { label: 'Starter Kit', href: '/produkter/starter-kit' },
    { label: 'Travel Kit', href: '/produkter/travel-kit' },
    { label: 'Refill 2-pack', href: '/produkter/refill-2pack' },
  ],
  info: [
    { label: 'Om oss', href: '/om-oss' },
    { label: 'FAQ', href: '/fragor-och-svar' },
    { label: 'Kontakt', href: '/kontakt' },
    { label: 'Frakt & retur', href: '/frakt-och-retur' },
  ],
  legal: [
    { label: 'Integritetspolicy', href: '/integritetspolicy' },
    { label: 'Köpvillkor', href: '/kopvillkor' },
    { label: 'Cookies', href: '/cookies' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <p className="font-semibold tracking-widest text-lg text-foreground mb-3">KLAR</p>
            <p className="text-sm text-muted leading-relaxed mb-4">
              Komplett klädvårdskit för dig som vill att favoritplaggen ska hålla längre.
            </p>
            <a href="mailto:hello@klarkit.se" className="text-sm text-muted hover:text-foreground transition-colors">
              hello@klarkit.se
            </a>
            <p className="text-xs text-muted mt-1">Kundtjänst på svenska</p>
          </div>

          {/* Shop column */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">Shop</p>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info column */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">Info</p>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.info.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal column */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-4">Villkor</p>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <span className="text-sm text-muted font-medium">Klarna</span>
            <span className="text-sm text-muted font-medium">Visa</span>
            <span className="text-sm text-muted font-medium">Mastercard</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs text-muted">
            <span>Org.nr: 556XXX-XXXX</span>{/* TODO: replace with real org.nr before launch */}
            <span className="hidden sm:inline">·</span>
            <span>© {new Date().getFullYear()} KLAR. Alla rättigheter förbehållna.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
