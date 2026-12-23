import { Loader2 } from 'lucide-react'
import { clsx } from 'clsx'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  children: React.ReactNode
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 py-1.5 text-xs font-medium rounded-[6px]',
  md: 'h-10 px-4 py-2.5 text-sm font-medium rounded-md',
  lg: 'h-12 px-5 py-3.5 text-base font-semibold rounded-[10px]',
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white hover:bg-primary-hover active:bg-primary-active disabled:bg-primary-disabled disabled:cursor-not-allowed disabled:opacity-100',
  secondary:
    'bg-background-secondary text-primary border border-border hover:bg-secondary-hover active:bg-secondary-active disabled:bg-background-secondary disabled:border-border disabled:text-text-muted disabled:cursor-not-allowed',
  ghost:
    'bg-transparent text-secondary hover:bg-background-secondary active:bg-background-secondary disabled:text-text-muted disabled:cursor-not-allowed',
  danger: 'bg-error text-white hover:bg-error-hover active:bg-error-hover disabled:bg-error disabled:cursor-not-allowed disabled:opacity-100',
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={clsx(
        'inline-flex items-center justify-center gap-2 transition-all duration-150 outline-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-0',
        sizeStyles[size],
        variantStyles[variant],
        loading && 'opacity-70 cursor-not-allowed',
        disabled && 'cursor-not-allowed',
        className,
      )}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
      ) : (
        <span className="pointer-events-none">{children}</span>
      )}
    </button>
  )
}
