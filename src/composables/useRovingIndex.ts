import { ref, type Ref } from 'vue'

export interface RovingIndexOptions {
  count: () => number
  orientation?: 'horizontal' | 'vertical'
  loop?: boolean
}

/**
 * Tracks an active index for roving-tabindex widgets (tabs, listbox options)
 * and maps arrow/home/end key presses to index changes.
 */
export function useRovingIndex(options: RovingIndexOptions): {
  activeIndex: Ref<number>
  onKeydown: (event: KeyboardEvent) => void
} {
  const { count, orientation = 'horizontal', loop = true } = options
  const activeIndex = ref(0)

  const nextKey = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown'
  const prevKey = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp'

  function move(delta: number) {
    const n = count()
    if (n === 0) return
    let next = activeIndex.value + delta
    if (loop) {
      next = (next + n) % n
    } else {
      next = Math.max(0, Math.min(n - 1, next))
    }
    activeIndex.value = next
  }

  function onKeydown(event: KeyboardEvent) {
    switch (event.key) {
      case nextKey:
        event.preventDefault()
        move(1)
        break
      case prevKey:
        event.preventDefault()
        move(-1)
        break
      case 'Home':
        event.preventDefault()
        activeIndex.value = 0
        break
      case 'End':
        event.preventDefault()
        activeIndex.value = Math.max(0, count() - 1)
        break
    }
  }

  return { activeIndex, onKeydown }
}
