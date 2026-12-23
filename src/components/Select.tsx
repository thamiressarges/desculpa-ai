import { ChevronDown } from 'lucide-react'
import { clsx } from 'clsx'

type SelectSize = 'sm' | 'md' | 'lg'

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  size?: SelectSize
  error?: boolean
}

const sizeStyles: Record<SelectSize, string> = {
  sm: 'h-[36px] px-3 py-2 text-xs rounded-[6px]',
  md: 'h-[44px] px-4 py-2.5 text-sm rounded-md',
  lg: 'h-[52px] px-5 py-3 text-base rounded-[10px]',
}

export function Select({
  size = 'md',
  error = false,
  className,
  children,
  ...props
}: SelectProps) {
  return (
    <div className="relative">
      <select
        className={clsx(
          'block w-full bg-background border border-border text-text-primary outline-none transition-colors appearance-none',
          'default:border-border default:bg-background pr-10',
          'focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-opacity-20 focus-visible:outline-none',
          error && 'border-error focus-visible:ring-error focus-visible:ring-opacity-20',
          'disabled:bg-background-secondary disabled:border-border disabled:text-text-muted disabled:cursor-not-allowed',
          sizeStyles[size],
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none"
        aria-hidden="true"
      />
    </div>
  )
}
