<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref } from 'vue'
import { TabsContextKey } from './TabsContext'

const props = defineProps<{ value: string; disabled?: boolean }>()

const context = inject(TabsContextKey)
if (!context) throw new Error('<Tab> must be used inside <Tabs>')

const el = ref<HTMLElement | null>(null)
const isActive = computed(() => context!.activeValue.value === props.value)

onMounted(() => {
  if (el.value) context!.register({ value: props.value, el: el.value })
})
onUnmounted(() => context!.unregister(props.value))

function activate() {
  if (!props.disabled) context!.select(props.value)
}
</script>

<template>
  <button
    :id="context.idFor('tab', value)"
    ref="el"
    type="button"
    role="tab"
    class="kora-reset kora-tab"
    :class="{ 'kora-tab--active': isActive }"
    :aria-selected="isActive"
    :aria-controls="context.idFor('panel', value)"
    :tabindex="isActive ? 0 : -1"
    :disabled="disabled"
    @click="activate"
  >
    <slot />
  </button>
</template>

<style scoped>
.kora-tab {
  padding: var(--kora-space-2) var(--kora-space-3);
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--kora-color-text-muted);
  font-weight: var(--kora-font-weight-medium);
  cursor: pointer;
}

.kora-tab:focus-visible {
  outline: none;
  box-shadow: var(--kora-shadow-focus);
}

.kora-tab--active {
  color: var(--kora-color-primary);
  border-bottom-color: var(--kora-color-primary);
}

.kora-tab:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
</style>
