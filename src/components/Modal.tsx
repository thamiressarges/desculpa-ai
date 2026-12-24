import { useCallback, useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { clsx } from 'clsx'
import { Button } from './Button'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  destructive?: boolean
  className?: string
  children: React.ReactNode
}

export function Modal({
  isOpen,
  onClose,
  title,
  destructive = false,
  className,
  children,
}: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLElement | null>(null)

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (destructive || e.target !== e.currentTarget) return
      onClose()
    },
    [destructive, onClose],
  )

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose],
  )

  useEffect(() => {
    if (!isOpen) return
    triggerRef.current = document.activeElement as HTMLElement | null
    document.addEventListener('keydown', handleKeyDown)
    requestAnimationFrame(() => {
      const first = modalRef.current?.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (first) first.focus({ preventScroll: true })
      else modalRef.current?.focus({ preventScroll: true })
    })
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, handleKeyDown])

  useEffect(() => {
    if (isOpen || !triggerRef.current) return
    const trigger = triggerRef.current
    triggerRef.current = null
    requestAnimationFrame(() => trigger.focus({ preventScroll: true }))
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={handleBackdropClick}
        aria-hidden="true"
      />
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        className={clsx(
          'fixed left-[50%] top-[50%] z-50 -translate-x-1/2 -translate-y-1/2 w-full max-w-[92vw] md:max-w-[720px] p-6 rounded-xl bg-background border border-border shadow-lg',
          className,
        )}
        tabIndex={-1}
      >
        {title && <h2 id="modal-title" className="text-text-primary text-lg font-semibold">{title}</h2>}
        <div className="mt-4 space-y-3">{children}</div>
        {!destructive && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute right-4 top-4"
            aria-label="Fechar modal"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </Button>
        )}
      </div>
    </>
  )
}
