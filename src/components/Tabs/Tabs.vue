<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import { useId } from '../../composables/useId'
import { TabsContextKey, type TabEntry } from './TabsContext'
import type { TabsProps } from './Tabs.types'

const props = withDefaults(defineProps<TabsProps>(), {
  orientation: 'horizontal',
})

const emit = defineEmits<{ 'update:modelValue': [string] }>()

const baseId = useId('kora-tabs')
const tabs = ref<TabEntry[]>([])
const activeValue = computed(() => props.modelValue)

function select(value: string) {
  if (value !== props.modelValue) emit('update:modelValue', value)
}

function register(entry: TabEntry) {
  tabs.value = [...tabs.value, entry]
}

function unregister(value: string) {
  tabs.value = tabs.value.filter((t) => t.value !== value)
}

function idFor(kind: 'tab' | 'panel', value: string) {
  return `${baseId}-${kind}-${value}`
}

provide(TabsContextKey, {
  activeValue,
  tabs,
  orientation: props.orientation,
  select,
  register,
  unregister,
  idFor,
})
</script>

<template>
  <div class="kora-reset kora-tabs">
    <slot />
  </div>
</template>

<style scoped>
.kora-tabs {
  display: flex;
  flex-direction: column;
  gap: var(--kora-space-3);
}
</style>
