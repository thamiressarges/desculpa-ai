import { clsx } from 'clsx'

type CardSize = 'md' | 'lg'
type CardVariant = 'default' | 'elevated'

interface CardProps {
  children: React.ReactNode
  size?: CardSize
  variant?: CardVariant
  className?: string
}

const sizeStyles: Record<CardSize, string> = {
  md: 'p-5',
  lg: 'p-6',
}

export function Card({
  children,
  size = 'md',
  variant = 'default',
  className,
}: CardProps) {
  return (
    <div
      className={clsx(
        'border border-border bg-card rounded-lg shadow-sm transition-shadow duration-200',
        variant === 'elevated' && 'hover:shadow-md',
        sizeStyles[size],
        className,
      )}
    >
      {children}
    </div>
  )
}
