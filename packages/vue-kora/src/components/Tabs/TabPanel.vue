<script setup lang="ts">
import { computed, inject } from 'vue'
import { TabsContextKey } from './TabsContext'

const props = defineProps<{ value: string }>()

const context = inject(TabsContextKey)
if (!context) throw new Error('<TabPanel> must be used inside <Tabs>')

const isActive = computed(() => context!.activeValue.value === props.value)
</script>

<template>
  <div
    v-show="isActive"
    :id="context.idFor('panel', value)"
    class="kora-reset kora-tab-panel"
    role="tabpanel"
    :aria-labelledby="context.idFor('tab', value)"
    tabindex="0"
  >
    <slot />
  </div>
</template>

<style scoped>
.kora-tab-panel {
  color: var(--kora-color-text);
}
.kora-tab-panel:focus-visible {
  outline: none;
  box-shadow: var(--kora-shadow-focus);
}
</style>
