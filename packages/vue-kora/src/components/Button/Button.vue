<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonProps } from './Button.types'

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  href: undefined,
  type: 'button',
})

defineEmits<{ click: [MouseEvent] }>()

const isDisabled = computed(() => props.disabled || props.loading)
const tag = computed(() => (props.href ? 'a' : 'button'))
</script>

<template>
  <component
    :is="tag"
    class="kora-reset kora-button"
    :class="[`kora-button--${variant}`, `kora-button--${size}`, { 'kora-button--loading': loading }]"
    :type="tag === 'button' ? type : undefined"
    :href="href"
    :disabled="tag === 'button' ? isDisabled : undefined"
    :aria-disabled="isDisabled || undefined"
    :tabindex="tag === 'a' && isDisabled ? -1 : undefined"
    @click="(e: MouseEvent) => !isDisabled && $emit('click', e)"
  >
    <span v-if="loading" class="kora-button__spinner" aria-hidden="true" />
    <span class="kora-button__label" :class="{ 'kora-button__label--hidden': loading }">
      <slot />
    </span>
    <span v-if="loading" class="kora-visually-hidden">Loading</span>
  </component>
</template>

<style scoped>
.kora-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--kora-space-2);
  border: 1px solid transparent;
  border-radius: var(--kora-radius-md);
  font-weight: var(--kora-font-weight-medium);
  cursor: pointer;
  text-decoration: none;
  transition:
    background-color var(--kora-duration-fast) var(--kora-ease-standard),
    border-color var(--kora-duration-fast) var(--kora-ease-standard),
    box-shadow var(--kora-duration-fast) var(--kora-ease-standard),
    transform var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-button:focus-visible {
  outline: none;
  box-shadow: var(--kora-shadow-focus);
}

.kora-button:disabled,
.kora-button[aria-disabled='true'] {
  cursor: not-allowed;
  opacity: 0.6;
}

.kora-button--sm {
  height: 2rem;
  padding: 0 var(--kora-space-3);
  font-size: var(--kora-font-size-sm);
}

.kora-button--md {
  height: 2.5rem;
  padding: 0 var(--kora-space-4);
  font-size: var(--kora-font-size-md);
}

.kora-button--lg {
  height: 3rem;
  padding: 0 var(--kora-space-5);
  font-size: var(--kora-font-size-lg);
}

.kora-button--primary,
.kora-button--secondary,
.kora-button--danger {
  box-shadow: var(--kora-shadow-sm);
}
.kora-button--primary:not(:disabled):not([aria-disabled='true']):hover,
.kora-button--secondary:not(:disabled):not([aria-disabled='true']):hover,
.kora-button--danger:not(:disabled):not([aria-disabled='true']):hover {
  box-shadow: var(--kora-shadow-md);
  transform: translateY(-1px);
}
.kora-button--primary:not(:disabled):not([aria-disabled='true']):active,
.kora-button--secondary:not(:disabled):not([aria-disabled='true']):active,
.kora-button--danger:not(:disabled):not([aria-disabled='true']):active {
  box-shadow: var(--kora-shadow-sm);
  transform: translateY(0);
}
.kora-button--primary:disabled,
.kora-button--secondary:disabled,
.kora-button--danger:disabled,
.kora-button--primary[aria-disabled='true'],
.kora-button--secondary[aria-disabled='true'],
.kora-button--danger[aria-disabled='true'] {
  box-shadow: none;
}

.kora-button--primary {
  background-color: var(--kora-color-primary);
  color: var(--kora-color-text-on-primary);
}
.kora-button--primary:not(:disabled):not([aria-disabled='true']):hover {
  background-color: var(--kora-color-primary-hover);
}
.kora-button--primary:not(:disabled):not([aria-disabled='true']):active {
  background-color: var(--kora-color-primary-active);
}

.kora-button--secondary {
  background-color: var(--kora-color-bg-raised);
  border-color: var(--kora-color-border-strong);
  color: var(--kora-color-text);
}
.kora-button--secondary:not(:disabled):not([aria-disabled='true']):hover {
  background-color: var(--kora-color-bg-sunken);
}

.kora-button--ghost {
  background-color: transparent;
  color: var(--kora-color-text);
}
.kora-button--ghost:not(:disabled):not([aria-disabled='true']):hover {
  background-color: var(--kora-color-bg-sunken);
}

.kora-button--danger {
  background-color: var(--kora-color-danger);
  color: var(--kora-color-text-on-primary);
}
.kora-button--danger:not(:disabled):not([aria-disabled='true']):hover {
  background-color: var(--kora-color-danger-hover);
}

.kora-button__label--hidden {
  visibility: hidden;
}

.kora-button__spinner {
  position: absolute;
  width: 1em;
  height: 1em;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: kora-spin 0.6s linear infinite;
}

.kora-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}

@keyframes kora-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
