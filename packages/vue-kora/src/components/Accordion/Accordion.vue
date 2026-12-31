<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import { useId } from '../../composables/useId'
import { AccordionContextKey, type AccordionItemEntry } from './AccordionContext'
import type { AccordionProps } from './Accordion.types'

const props = withDefaults(defineProps<AccordionProps>(), {
  modelValue: undefined,
  type: 'single',
  collapsible: true,
  disabled: false,
})

const emit = defineEmits<{ 'update:modelValue': [value: string | string[] | undefined] }>()

const baseId = useId('kora-accordion')
const items = ref<AccordionItemEntry[]>([])

const openValues = computed<string[]>(() => {
  if (props.modelValue === undefined) return []
  return Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue]
})

function isOpen(value: string) {
  return openValues.value.includes(value)
}

function toggle(value: string) {
  if (props.type === 'multiple') {
    const next = isOpen(value)
      ? openValues.value.filter((v) => v !== value)
      : [...openValues.value, value]
    emit('update:modelValue', next)
    return
  }

  if (isOpen(value)) {
    if (props.collapsible) emit('update:modelValue', undefined)
    return
  }
  emit('update:modelValue', value)
}

function register(entry: AccordionItemEntry) {
  items.value = [...items.value.filter((i) => i.value !== entry.value), entry]
}

function unregister(value: string) {
  items.value = items.value.filter((i) => i.value !== value)
}

function idFor(kind: 'trigger' | 'panel', value: string) {
  return `${baseId}-${kind}-${value}`
}

provide(AccordionContextKey, {
  type: props.type,
  disabled: props.disabled,
  openValues,
  items,
  isOpen,
  toggle,
  register,
  unregister,
  idFor,
})

function onKeydown(event: KeyboardEvent) {
  const list = items.value.filter((i) => !i.disabled)
  if (list.length === 0) return

  const currentIndex = list.findIndex((i) => i.el === document.activeElement)
  let nextIndex: number | null = null

  switch (event.key) {
    case 'ArrowDown':
      nextIndex = (currentIndex + 1 + list.length) % list.length
      break
    case 'ArrowUp':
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
  list[nextIndex].el.focus()
}
</script>

<template>
  <div
    class="kora-reset kora-accordion"
    :aria-disabled="disabled || undefined"
    @keydown="onKeydown"
  >
    <slot />
  </div>
</template>

<style scoped>
.kora-accordion {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--kora-color-border);
  border-radius: var(--kora-radius-lg);
  overflow: hidden;
}
</style>
