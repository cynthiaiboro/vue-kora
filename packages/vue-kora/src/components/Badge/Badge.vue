<script setup lang="ts">
import type { BadgeProps } from './Badge.types'

withDefaults(defineProps<BadgeProps>(), {
  variant: 'neutral',
})
</script>

<template>
  <span class="kora-reset kora-badge" :class="`kora-badge--${variant}`">
    <slot />
  </span>
</template>

<style scoped>
.kora-badge {
  display: inline-flex;
  align-items: center;
  gap: var(--kora-space-1);
  padding: 0 var(--kora-space-2);
  height: 1.25rem;
  border-radius: var(--kora-radius-full);
  font-size: var(--kora-font-size-xs);
  font-weight: var(--kora-font-weight-medium);
  line-height: 1;
  white-space: nowrap;
}

.kora-badge--primary {
  background-color: var(--kora-color-primary-subtle);
  color: var(--kora-color-primary);
}

.kora-badge--success {
  background-color: var(--kora-color-success-subtle);
  color: var(--kora-color-success);
}

.kora-badge--warning {
  background-color: var(--kora-color-warning-subtle);
  color: var(--kora-color-warning);
}

.kora-badge--danger {
  background-color: var(--kora-color-danger-subtle);
  color: var(--kora-color-danger);
}

.kora-badge--neutral {
  background-color: var(--kora-color-bg-sunken);
  color: var(--kora-color-text-muted);
}
</style>
