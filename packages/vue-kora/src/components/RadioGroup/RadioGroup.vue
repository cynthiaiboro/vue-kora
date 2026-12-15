<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import { useId } from '../../composables/useId'
import { RadioGroupContextKey, type RadioEntry } from './RadioGroupContext'
import type { RadioGroupProps } from './RadioGroup.types'

const props = withDefaults(defineProps<RadioGroupProps>(), {
  modelValue: undefined,
  name: undefined,
  disabled: false,
  orientation: 'vertical',
  label: undefined,
})

const emit = defineEmits<{ 'update:modelValue': [string] }>()

const baseId = useId('kora-radio-group')
const groupName = props.name ?? baseId
const radios = ref<RadioEntry[]>([])
const modelValue = computed(() => props.modelValue)

const nextKey = props.orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown'
const prevKey = props.orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp'

function select(value: string) {
  if (value !== props.modelValue) emit('update:modelValue', value)
}

function register(entry: RadioEntry) {
  radios.value = [...radios.value.filter((r) => r.value !== entry.value), entry]
}

function unregister(value: string) {
  radios.value = radios.value.filter((r) => r.value !== value)
}

function idFor(value: string) {
  return `${baseId}-${value}`
}

provide(RadioGroupContextKey, {
  name: groupName,
  modelValue,
  disabled: props.disabled,
  orientation: props.orientation,
  radios,
  select,
  register,
  unregister,
  idFor,
})

function onKeydown(event: KeyboardEvent) {
  const list = radios.value.filter((r) => !r.disabled)
  if (list.length === 0) return

  const currentIndex = list.findIndex((r) => r.value === props.modelValue)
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
    class="kora-reset kora-radio-group"
    role="radiogroup"
    :aria-label="label"
    :aria-orientation="orientation"
    :aria-disabled="disabled || undefined"
    @keydown="onKeydown"
  >
    <slot />
  </div>
</template>

<style scoped>
.kora-radio-group {
  display: flex;
  flex-direction: column;
  gap: var(--kora-space-2);
}

.kora-radio-group[aria-orientation='horizontal'] {
  flex-direction: row;
  gap: var(--kora-space-4);
}
</style>
