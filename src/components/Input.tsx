import { clsx } from 'clsx'

type InputSize = 'sm' | 'md' | 'lg'

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: InputSize
  error?: boolean
}

const sizeStyles: Record<InputSize, string> = {
  sm: 'h-[36px] px-3 py-2 text-xs rounded-[6px]',
  md: 'h-[44px] px-4 py-2.5 text-sm rounded-md',
  lg: 'h-[52px] px-5 py-3 text-base rounded-[10px]',
}

export function Input({
  size = 'md',
  error = false,
  className,
  ...props
}: InputProps) {
  return (
    <input
      className={clsx(
        'block w-full bg-background border border-border text-text-primary placeholder:text-text-muted outline-none transition-colors',
        'default:border-border default:bg-background',
        'focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-opacity-20 focus-visible:outline-none',
        error && 'border-error focus-visible:ring-error focus-visible:ring-opacity-20',
        disabledStyle(),
        sizeStyles[size],
        className,
      )}
      {...props}
    />
  )
}

function disabledStyle(): string {
  return 'disabled:bg-background-secondary disabled:border-border disabled:text-text-muted disabled:cursor-not-allowed'
}
