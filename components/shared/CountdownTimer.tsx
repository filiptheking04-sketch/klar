'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { formatPrice } from '@/lib/utils'

type CountdownTimerProps = {
  unitsRemaining?: number
  endDate?: Date
  launchPrice?: number
  className?: string
}

export function CountdownTimer({
  unitsRemaining,
  endDate,
  launchPrice = 449,
  className,
}: CountdownTimerProps) {
  const [daysLeft, setDaysLeft] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (endDate) {
      const diff = Math.ceil((endDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
      setDaysLeft(diff)
    }
  }, [endDate])

  if (!mounted) return null

  const isPast = endDate && daysLeft !== null && daysLeft <= 0
  if (isPast) return null

  const parts: string[] = []
  if (launchPrice) parts.push(`Grundarpris: ${formatPrice(launchPrice)}`)
  if (unitsRemaining !== undefined) parts.push(`${unitsRemaining} kit kvar`)
  if (daysLeft !== null) parts.push(`${daysLeft} ${daysLeft === 1 ? 'dag' : 'dagar'} kvar`)

  return (
    <p className={cn('text-sm text-muted', className)}>
      {parts.join(' · ')}
    </p>
  )
}

export default CountdownTimer
