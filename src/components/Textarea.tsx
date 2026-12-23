import { clsx } from 'clsx'

type TextareaSize = 'sm' | 'md' | 'lg'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  size?: TextareaSize
  error?: boolean
}

const sizeStyles: Record<TextareaSize, string> = {
  sm: 'px-3 py-2 text-xs rounded-[6px] min-h-[36px]',
  md: 'px-4 py-2.5 text-sm rounded-md min-h-[44px]',
  lg: 'px-5 py-3 text-base rounded-[10px] min-h-[52px]',
}

export function Textarea({
  size = 'md',
  error = false,
  className,
  ...props
}: TextareaProps) {
  return (
    <textarea
      className={clsx(
        'block w-full bg-background border border-border text-text-primary placeholder:text-text-muted outline-none transition-colors resize-y',
        'default:border-border default:bg-background',
        'focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-opacity-20 focus-visible:outline-none',
        error && 'border-error focus-visible:ring-error focus-visible:ring-opacity-20',
        'disabled:bg-background-secondary disabled:border-border disabled:text-text-muted disabled:cursor-not-allowed',
        sizeStyles[size],
        className,
      )}
      {...props}
    />
  )
}
