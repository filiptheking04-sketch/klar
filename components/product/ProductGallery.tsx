'use client'

import { useState, useCallback, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

type ProductGalleryProps = {
  images: string[]
  productName: string
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const mainRef = useRef<HTMLDivElement>(null)

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
      }
    },
    [images.length],
  )

  useEffect(() => {
    const el = mainRef.current
    if (!el) return
    el.addEventListener('keydown', handleKeyDown)
    return () => el.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  const placeholderColors = [
    'bg-[#E8E6E0]',
    'bg-[#DDD9D0]',
    'bg-[#D4D0C8]',
    'bg-[#CBC8BF]',
  ]

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div
        ref={mainRef}
        tabIndex={0}
        role="img"
        aria-label={`${productName} — bild ${selectedIndex + 1} av ${images.length}`}
        className={cn(
          'aspect-square w-full rounded-2xl flex items-center justify-center',
          'outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2',
          'cursor-default select-none',
          placeholderColors[selectedIndex % placeholderColors.length],
        )}
      >
        <span className="text-muted text-sm">Produktbild {selectedIndex + 1}</span>
      </div>

      {/* Thumbnails */}
      <ul className="flex gap-2 list-none p-0 m-0" aria-label="Produktbilder">
        {images.map((_, i) => (
          <li key={i} className="flex-1">
            <button
              onClick={() => setSelectedIndex(i)}
              aria-label={`Visa bild ${i + 1}`}
              aria-pressed={selectedIndex === i}
              className={cn(
                'relative w-full aspect-square rounded-lg overflow-hidden transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground',
                placeholderColors[i % placeholderColors.length],
                selectedIndex === i
                  ? 'ring-2 ring-foreground ring-offset-1'
                  : 'opacity-60 hover:opacity-90',
              )}
            >
              <span className="sr-only">Bild {i + 1}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ProductGallery
