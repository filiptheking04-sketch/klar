'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

type FAQItem = {
  question: string
  answer: string
}

type FAQAccordionProps = {
  items: FAQItem[]
  className?: string
}

export function FAQAccordion({ items, className }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className={cn('divide-y divide-border', className)}>
      {items.map((item, i) => {
        const isOpen = openIndex === i
        return (
          <div key={item.question}>
            <button
              className="flex items-center justify-between w-full py-5 text-left gap-4"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span className="text-base font-medium text-foreground">{item.question}</span>
              <svg
                className={cn(
                  'w-5 h-5 text-muted flex-shrink-0 transition-transform duration-200',
                  isOpen && 'rotate-180',
                )}
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 7.5L10 12.5L15 7.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div
              className={cn(
                'overflow-hidden transition-all duration-200',
                isOpen ? 'max-h-[600px] pb-5' : 'max-h-0',
              )}
            >
              <p className="text-sm text-muted leading-relaxed whitespace-pre-line">{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default FAQAccordion
