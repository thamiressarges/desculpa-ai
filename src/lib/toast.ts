import { toast } from 'sonner'

export function showSuccess(message: string): string | number {
  return toast.success(message)
}

export function showError(message: string): string | number {
  return toast.error(message)
}

export function showInfo(message: string): string | number {
  return toast.info(message)
}

export { toast }
