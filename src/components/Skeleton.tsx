import { useEffect } from 'react'
import { clsx } from 'clsx'

type SkeletonVariant = 'text' | 'avatar' | 'button' | 'card'

interface SkeletonProps {
  variant?: SkeletonVariant
  className?: string
}

const radiusStyles: Record<SkeletonVariant, string> = {
  text: 'rounded-[4px]',
  avatar: 'rounded-full',
  button: 'rounded-md',
  card: 'rounded-lg',
}

const sizeStyles: Record<SkeletonVariant, string> = {
  text: 'h-4 w-48',
  avatar: 'w-10 h-10',
  button: 'h-10 w-32',
  card: 'h-48 w-full',
}

const KEYFRAMES_ID = 'ds-skeleton-shimmer'

export function Skeleton({ variant = 'text', className }: SkeletonProps) {
  useEffect(() => {
    const existing = document.getElementById(KEYFRAMES_ID)
    if (existing) return undefined
    const style = document.createElement('style')
    style.id = KEYFRAMES_ID
    style.textContent =
      '@keyframes ds-shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }'
    document.head.appendChild(style)
    return () => style.remove()
  }, [])

  const shimmerStyle: React.CSSProperties = {
    background: `linear-gradient(90deg, transparent 0%, rgb(var(--ds-border)) 50%, transparent 100%)`,
    backgroundSize: '200% 100%',
    animation: 'ds-shimmer 1.5s infinite ease-in-out',
  }

  return (
    <div
      className={clsx(
        'overflow-hidden relative bg-background-secondary',
        radiusStyles[variant],
        sizeStyles[variant],
        className,
      )}
    >
      <div className="absolute inset-0 h-full w-full" style={shimmerStyle} />
    </div>
  )
}
