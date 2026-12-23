import { clsx } from 'clsx'

type BadgeVariant = 'default' | 'primary' | 'success' | 'error' | 'warning' | 'info'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  className?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-background-secondary text-text-secondary',
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success/10 text-success',
  error: 'bg-error/10 text-error',
  warning: 'bg-warning/10 text-warning',
  info: 'bg-info/10 text-info',
}

export function Badge({
  children,
  variant = 'default',
  className,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 rounded-[6px] px-2 py-0.5 text-[12px] font-semibold uppercase tracking-tight',
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
