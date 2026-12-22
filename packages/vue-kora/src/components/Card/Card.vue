<script setup lang="ts">
import type { CardProps } from './Card.types'

withDefaults(defineProps<CardProps>(), {
  elevation: 'sm',
  noPadding: false,
})
</script>

<template>
  <div class="kora-reset kora-card" :class="[`kora-card--${elevation}`, { 'kora-card--no-padding': noPadding }]">
    <div v-if="$slots.header" class="kora-card__header">
      <slot name="header" />
    </div>
    <div class="kora-card__body">
      <slot />
    </div>
    <div v-if="$slots.footer" class="kora-card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
.kora-card {
  display: flex;
  flex-direction: column;
  background-color: var(--kora-color-bg-raised);
  border: 1px solid var(--kora-color-border);
  border-radius: var(--kora-radius-lg);
  color: var(--kora-color-text);
  transition: box-shadow var(--kora-duration-base) var(--kora-ease-standard);
}

.kora-card--flat {
  box-shadow: none;
}
.kora-card--sm {
  box-shadow: var(--kora-shadow-sm);
}
.kora-card--md {
  box-shadow: var(--kora-shadow-md);
}
.kora-card--lg {
  box-shadow: var(--kora-shadow-lg);
}

.kora-card__header,
.kora-card__body,
.kora-card__footer {
  padding: var(--kora-space-4);
}

.kora-card--no-padding .kora-card__header,
.kora-card--no-padding .kora-card__body,
.kora-card--no-padding .kora-card__footer {
  padding: 0;
}

.kora-card__header {
  border-bottom: 1px solid var(--kora-color-border);
  font-weight: var(--kora-font-weight-semibold);
}

.kora-card__footer {
  border-top: 1px solid var(--kora-color-border);
}

.kora-card__body {
  flex: 1;
}
</style>
