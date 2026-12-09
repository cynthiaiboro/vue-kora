import { reactive } from 'vue'
import type { ToastItem, ToastOptions } from '../components/Toast/Toast.types'

let counter = 0
const toasts = reactive<ToastItem[]>([])

function dismiss(id: string) {
  const index = toasts.findIndex((t) => t.id === id)
  if (index !== -1) toasts.splice(index, 1)
}

function toast(message: string, options: ToastOptions = {}): string {
  counter += 1
  const id = `kora-toast-${counter}`
  const item: ToastItem = {
    id,
    message,
    variant: options.variant ?? 'info',
    duration: options.duration ?? 5000,
  }
  toasts.push(item)

  if (item.duration > 0) {
    setTimeout(() => dismiss(id), item.duration)
  }

  return id
}

/** Shared toast queue — call `toast()` anywhere, render `<ToastContainer>` once near the app root. */
export function useToast() {
  return { toasts, toast, dismiss }
}
