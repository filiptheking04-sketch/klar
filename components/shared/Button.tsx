import Link from 'next/link'
import { cn } from '@/lib/utils'

type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
  disabled?: boolean
  className?: string
  children: React.ReactNode
  type?: 'button' | 'submit'
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  disabled,
  className,
  children,
  type = 'button',
  fullWidth,
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center font-medium transition-colors rounded-xl',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    {
      primary: 'bg-foreground text-white hover:bg-foreground/90',
      secondary: 'border border-foreground text-foreground hover:bg-foreground hover:text-white',
      ghost: 'text-foreground hover:bg-border',
    }[variant],
    {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-sm',
      lg: 'px-8 py-4 text-base',
    }[size],
    fullWidth && 'w-full',
    className,
  )

  if (href) {
    if (disabled) {
      return <span className={cn(classes, 'opacity-50 cursor-not-allowed pointer-events-none')}>{children}</span>
    }
    return <Link href={href} className={classes}>{children}</Link>
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  )
}

export default Button
