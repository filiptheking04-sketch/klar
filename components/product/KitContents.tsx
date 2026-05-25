import { type Product } from '@/lib/products'

const ICON_MAP: Record<string, string> = {
  shaver: '⚡',
  brush: '🪥',
  roller: '🔄',
  pouch: '👜',
}

type KitContentsProps = {
  contents: Product['contents']
}

export function KitContents({ contents }: KitContentsProps) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-lg font-semibold text-foreground">Vad ingår?</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {contents.map((item) => (
          <div
            key={item.name}
            className="flex gap-3 p-4 bg-surface border border-border rounded-xl"
          >
            <span
              className="text-2xl flex-shrink-0 leading-none mt-0.5"
              aria-hidden="true"
            >
              {ICON_MAP[item.icon] ?? '•'}
            </span>
            <div className="flex flex-col gap-0.5">
              <p className="text-sm font-semibold text-foreground">{item.name}</p>
              <p className="text-xs text-muted leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default KitContents
