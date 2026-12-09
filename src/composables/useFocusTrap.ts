import { nextTick, onMounted, onUnmounted, watch, type Ref } from 'vue'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',')

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
}

/**
 * Traps Tab/Shift+Tab focus cycling within `container` while `active` is true,
 * and restores focus to the previously focused element on deactivation.
 */
export function useFocusTrap(container: Ref<HTMLElement | null>, active: Ref<boolean>) {
  let previouslyFocused: HTMLElement | null = null

  function handleKeydown(event: KeyboardEvent) {
    if (event.key !== 'Tab' || !container.value) return
    const focusable = getFocusable(container.value)
    if (focusable.length === 0) {
      event.preventDefault()
      return
    }

    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    const current = document.activeElement as HTMLElement | null

    if (event.shiftKey && current === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && current === last) {
      event.preventDefault()
      first.focus()
    }
  }

  function activate() {
    previouslyFocused = document.activeElement as HTMLElement | null
    document.addEventListener('keydown', handleKeydown, true)
    nextTick(() => {
      if (!container.value) return
      const focusable = getFocusable(container.value)
      ;(focusable[0] ?? container.value).focus()
    })
  }

  function deactivate() {
    document.removeEventListener('keydown', handleKeydown, true)
    previouslyFocused?.focus()
    previouslyFocused = null
  }

  onMounted(() => {
    if (active.value) activate()
  })

  watch(active, (isActive) => {
    if (isActive) activate()
    else deactivate()
  })

  onUnmounted(() => {
    document.removeEventListener('keydown', handleKeydown, true)
  })

  return { activate, deactivate }
}
