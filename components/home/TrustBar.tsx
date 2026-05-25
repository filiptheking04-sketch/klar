const TRUST_ITEMS = [
  '✓ Fri frakt',
  '✓ 30 dagars öppet köp',
  '✓ Skickas inom 24h',
  '✓ Säker betalning',
]

export function TrustBar() {
  return (
    <div className="border-y border-border bg-surface">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-4">
        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
          {TRUST_ITEMS.map((item) => (
            <li key={item} className="text-sm text-foreground font-medium whitespace-nowrap">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default TrustBar
