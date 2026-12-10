<script setup lang="ts">
import { inject } from 'vue'
import { TabsContextKey } from './TabsContext'

const context = inject(TabsContextKey)
if (!context) throw new Error('<TabList> must be used inside <Tabs>')

const nextKey = context.orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown'
const prevKey = context.orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp'

function onKeydown(event: KeyboardEvent) {
  const { tabs, activeValue, select } = context!
  const list = tabs.value
  if (list.length === 0) return

  const currentIndex = list.findIndex((t) => t.value === activeValue.value)
  let nextIndex: number | null = null

  switch (event.key) {
    case nextKey:
      nextIndex = (currentIndex + 1 + list.length) % list.length
      break
    case prevKey:
      nextIndex = (currentIndex - 1 + list.length) % list.length
      break
    case 'Home':
      nextIndex = 0
      break
    case 'End':
      nextIndex = list.length - 1
      break
    default:
      return
  }

  event.preventDefault()
  const target = list[nextIndex]
  select(target.value)
  target.el.focus()
}
</script>

<template>
  <div
    class="kora-reset kora-tab-list"
    role="tablist"
    :aria-orientation="context.orientation"
    @keydown="onKeydown"
  >
    <slot />
  </div>
</template>

<style scoped>
.kora-tab-list {
  display: inline-flex;
  gap: var(--kora-space-1);
  border-bottom: 1px solid var(--kora-color-border);
}

.kora-tab-list[aria-orientation='vertical'] {
  flex-direction: column;
  border-bottom: none;
  border-right: 1px solid var(--kora-color-border);
}
</style>
