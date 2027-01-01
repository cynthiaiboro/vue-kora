<script setup lang="ts">
import type { BreadcrumbProps } from './Breadcrumb.types'

withDefaults(defineProps<BreadcrumbProps>(), {
  separator: '/',
})
</script>

<template>
  <nav class="kora-reset kora-breadcrumb" aria-label="breadcrumb">
    <ol class="kora-breadcrumb__list">
      <li v-for="(item, index) in items" :key="`${item.label}-${index}`" class="kora-breadcrumb__item">
        <a v-if="item.href && index !== items.length - 1" class="kora-breadcrumb__link" :href="item.href">
          {{ item.label }}
        </a>
        <span
          v-else
          class="kora-breadcrumb__current"
          :aria-current="index === items.length - 1 ? 'page' : undefined"
        >
          {{ item.label }}
        </span>
        <span v-if="index !== items.length - 1" class="kora-breadcrumb__separator" aria-hidden="true">
          {{ separator }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.kora-breadcrumb__list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--kora-space-1);
}

.kora-breadcrumb__item {
  display: flex;
  align-items: center;
  gap: var(--kora-space-1);
}

.kora-breadcrumb__link {
  color: var(--kora-color-text-muted);
  font-size: var(--kora-font-size-sm);
  text-decoration: none;
  border-radius: var(--kora-radius-sm);
  transition: color var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-breadcrumb__link:hover {
  color: var(--kora-color-primary);
  text-decoration: underline;
}

.kora-breadcrumb__link:focus-visible {
  outline: none;
  box-shadow: var(--kora-shadow-focus);
}

.kora-breadcrumb__current {
  color: var(--kora-color-text);
  font-size: var(--kora-font-size-sm);
  font-weight: var(--kora-font-weight-medium);
}

.kora-breadcrumb__separator {
  color: var(--kora-color-text-muted);
  font-size: var(--kora-font-size-sm);
}
</style>
