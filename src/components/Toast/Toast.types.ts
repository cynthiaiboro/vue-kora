export type ToastVariant = 'info' | 'success' | 'warning' | 'danger'

export interface ToastOptions {
  /** Visual style / semantic category of the toast. */
  variant?: ToastVariant
  /** Milliseconds before auto-dismiss; 0 disables auto-dismiss. */
  duration?: number
}

export interface ToastItem extends ToastOptions {
  id: string
  message: string
  variant: ToastVariant
  duration: number
}
