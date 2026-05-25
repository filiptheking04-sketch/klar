import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(amount: number): string {
  return `${amount} kr`
}

export function formatPriceWithLabel(amount: number): string {
  return `${amount} kr inkl. moms`
}
