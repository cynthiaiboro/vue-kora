<script setup lang="ts">
import { computed } from 'vue'
import type { PaginationProps } from './Pagination.types'

const props = withDefaults(defineProps<PaginationProps>(), {
  boundaryCount: 1,
  siblingCount: 1,
  disabled: false,
  label: 'pagination',
})

const emit = defineEmits<{ 'update:modelValue': [page: number] }>()

function range(start: number, end: number): number[] {
  if (start > end) return []
  return Array.from({ length: end - start + 1 }, (_, i) => start + i)
}

const pages = computed<Array<number | 'ellipsis'>>(() => {
  const total = Math.max(props.totalPages, 0)
  const boundary = Math.max(props.boundaryCount, 0)
  const sibling = Math.max(props.siblingCount, 0)

  if (total <= boundary * 2 + sibling * 2 + 3) return range(1, total)

  const shown = new Set<number>([
    ...range(1, Math.min(boundary, total)),
    ...range(Math.max(total - boundary + 1, 1), total),
    ...range(Math.max(props.modelValue - sibling, 1), Math.min(props.modelValue + sibling, total)),
  ])

  const sorted = [...shown].sort((a, b) => a - b)
  const items: Array<number | 'ellipsis'> = []
  sorted.forEach((page, index) => {
    const previous = sorted[index - 1]
    if (index > 0 && previous !== undefined && page - previous > 1) items.push('ellipsis')
    items.push(page)
  })
  return items
})

function goTo(page: number) {
  if (props.disabled || page < 1 || page > props.totalPages || page === props.modelValue) return
  emit('update:modelValue', page)
}
</script>

<template>
  <nav class="kora-reset kora-pagination" :aria-label="label">
    <ul class="kora-pagination__list">
      <li>
        <button
          type="button"
          class="kora-pagination__control"
          aria-label="Previous page"
          :disabled="disabled || modelValue <= 1"
          @click="goTo(modelValue - 1)"
        >
          <span aria-hidden="true">&lsaquo;</span>
        </button>
      </li>
      <li v-for="(item, index) in pages" :key="item === 'ellipsis' ? `ellipsis-${index}` : item">
        <span v-if="item === 'ellipsis'" class="kora-pagination__ellipsis" aria-hidden="true">&hellip;</span>
        <button
          v-else
          type="button"
          class="kora-pagination__page"
          :class="{ 'kora-pagination__page--current': item === modelValue }"
          :aria-current="item === modelValue ? 'page' : undefined"
          :aria-label="`Page ${item}`"
          :disabled="disabled"
          @click="goTo(item)"
        >
          {{ item }}
        </button>
      </li>
      <li>
        <button
          type="button"
          class="kora-pagination__control"
          aria-label="Next page"
          :disabled="disabled || modelValue >= totalPages"
          @click="goTo(modelValue + 1)"
        >
          <span aria-hidden="true">&rsaquo;</span>
        </button>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.kora-pagination__list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--kora-space-1);
  list-style: none;
}

.kora-pagination__control,
.kora-pagination__page {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2rem;
  height: 2rem;
  padding: 0 var(--kora-space-2);
  border: 1px solid transparent;
  border-radius: var(--kora-radius-md);
  background-color: transparent;
  color: var(--kora-color-text);
  font-size: var(--kora-font-size-sm);
  cursor: pointer;
  transition:
    background-color var(--kora-duration-fast) var(--kora-ease-standard),
    color var(--kora-duration-fast) var(--kora-ease-standard);
}

.kora-pagination__control:hover:not(:disabled),
.kora-pagination__page:hover:not(:disabled) {
  background-color: var(--kora-color-bg-sunken);
}

.kora-pagination__control:focus-visible,
.kora-pagination__page:focus-visible {
  outline: none;
  box-shadow: var(--kora-shadow-focus);
}

.kora-pagination__control:disabled,
.kora-pagination__page:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.kora-pagination__page--current {
  background-color: var(--kora-color-primary);
  color: var(--kora-color-text-on-primary);
  font-weight: var(--kora-font-weight-medium);
}

.kora-pagination__page--current:hover:not(:disabled) {
  background-color: var(--kora-color-primary-hover);
}

.kora-pagination__ellipsis {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 2rem;
  height: 2rem;
  color: var(--kora-color-text-muted);
  font-size: var(--kora-font-size-sm);
}
</style>
