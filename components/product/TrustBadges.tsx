const BADGES = [
  {
    label: '30 dagars öppet köp',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 flex-shrink-0" aria-hidden="true">
        <path
          d="M10 2a8 8 0 100 16A8 8 0 0010 2zm3.707 6.293a1 1 0 00-1.414-1.414L9 10.172 7.707 8.879a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: 'Fri frakt från 399 kr',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 flex-shrink-0" aria-hidden="true">
        <path
          d="M3 4a1 1 0 011-1h9a1 1 0 011 1v1h1.5A1.5 1.5 0 0117 6.5v4a1.5 1.5 0 01-1.5 1.5H14v1a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm10 6V5H4v9h1.17A2 2 0 017 13a2 2 0 011.83 1H13v-1h-1.5A1.5 1.5 0 0110 11.5V10h3zm1 0h1.5a.5.5 0 00.5-.5v-4a.5.5 0 00-.5-.5H14v5zM6 14a1 1 0 100 2 1 1 0 000-2zm6 0a1 1 0 100 2 1 1 0 000-2z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: 'Säker betalning — Klarna, Visa, MC',
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 flex-shrink-0" aria-hidden="true">
        <path
          d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
          fill="currentColor"
        />
      </svg>
    ),
  },
]

export function TrustBadges() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-4 border-t border-b border-border">
      {BADGES.map((badge, i) => (
        <div key={i} className="flex items-center gap-1.5 text-xs text-muted sm:flex-1">
          <span className="text-foreground">{badge.icon}</span>
          <span>{badge.label}</span>
        </div>
      ))}
    </div>
  )
}

export default TrustBadges
