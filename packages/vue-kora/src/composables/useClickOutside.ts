import { onMounted, onUnmounted, type Ref } from 'vue'

export function useClickOutside(target: Ref<HTMLElement | null>, onOutside: (event: PointerEvent) => void) {
  function handler(event: PointerEvent) {
    const el = target.value
    if (!el || el.contains(event.target as Node)) return
    onOutside(event)
  }

  onMounted(() => document.addEventListener('pointerdown', handler, true))
  onUnmounted(() => document.removeEventListener('pointerdown', handler, true))
}
