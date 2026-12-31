<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref, watch } from 'vue'
import { AccordionContextKey } from './AccordionContext'

const props = withDefaults(
  defineProps<{
    value: string
    header?: string
    disabled?: boolean
    headingLevel?: 2 | 3 | 4 | 5 | 6
  }>(),
  {
    header: undefined,
    disabled: false,
    headingLevel: 3,
  },
)

const context = inject(AccordionContextKey)
if (!context) throw new Error('<AccordionItem> must be used inside <Accordion>')

const el = ref<HTMLButtonElement | null>(null)
const isDisabled = computed(() => context!.disabled || props.disabled)
const isOpen = computed(() => context!.isOpen(props.value))
const headingTag = computed(() => `h${props.headingLevel}`)

function syncRegistration() {
  if (!el.value) return
  context!.register({ value: props.value, el: el.value, disabled: isDisabled.value })
}

onMounted(syncRegistration)
watch(isDisabled, syncRegistration)
onUnmounted(() => context!.unregister(props.value))

function toggle() {
  if (!isDisabled.value) context!.toggle(props.value)
}
</script>

<template>
  <div class="kora-accordion-item" :class="{ 'kora-accordion-item--open': isOpen }">
    <component :is="headingTag" class="kora-reset kora-accordion-item__heading">
      <button
        :id="context.idFor('trigger', value)"
        ref="el"
        type="button"
        class="kora-reset kora-accordion-item__trigger"
        :aria-expanded="isOpen"
        :aria-controls="context.idFor('panel', value)"
        :disabled="isDisabled"
        @click="toggle"
      >
        <span class="kora-accordion-item__trigger-label"><slot name="header">{{ header }}</slot></span>
        <svg
          class="kora-accordion-item__icon"
          aria-hidden="true"
          viewBox="0 0 16 16"
          width="16"
          height="16"
        >
          <path
            d="M4 6l4 4 4-4"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </component>
    <div
      v-show="isOpen"
      :id="context.idFor('panel', value)"
      class="kora-reset kora-accordion-item__panel"
      :aria-labelledby="context.idFor('trigger', value)"
    >
      <div class="kora-accordion-item__panel-inner">
        <slot />
      </div>
    </div>
  </div>
</template>

<style scoped>
.kora-accordion-item {
  border-bottom: 1px solid var(--kora-color-border);
}

.kora-accordion-item:last-child {
  border-bottom: none;
}

.kora-accordion-item__heading {
  margin: 0;
  font-size: inherit;
  font-weight: inherit;
}

.kora-accordion-item__trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--kora-space-2);
  width: 100%;
  padding: var(--kora-space-3) var(--kora-space-4);
  border: none;
  background-color: var(--kora-color-bg-raised);
  color: var(--kora-color-text);
  font-size: var(--kora-font-size-md);
  font-weight: var(--kora-font-weight-medium);
  text-align: left;
  cursor: pointer;
  transition: background-color var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-accordion-item__trigger:not(:disabled):hover {
  background-color: var(--kora-color-bg-sunken);
}

.kora-accordion-item__trigger:focus-visible {
  outline: none;
  box-shadow: var(--kora-shadow-focus);
}

.kora-accordion-item__trigger:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.kora-accordion-item__icon {
  flex-shrink: 0;
  color: var(--kora-color-text-muted);
  transition: transform var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-accordion-item--open .kora-accordion-item__icon {
  transform: rotate(180deg);
}

.kora-accordion-item__panel {
  background-color: var(--kora-color-bg-raised);
  color: var(--kora-color-text);
}

.kora-accordion-item__panel-inner {
  padding: var(--kora-space-2) var(--kora-space-4) var(--kora-space-4);
}
</style>
