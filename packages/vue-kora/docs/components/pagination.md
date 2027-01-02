# Pagination

![Pagination](../assets/pagination.png)

Page-number controls for navigating a result set that's split across multiple pages, with previous/next buttons and the current page marked for assistive tech.

## When to use it

Use `Pagination` when a list or table is too long to show all at once and is split into fixed-size pages (e.g. search results, a table, a paginated API response). For continuous content loaded on scroll, it's unnecessary.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `modelValue` | `number` | — | Current page, 1-indexed. Pair with `v-model`. |
| `totalPages` | `number` | — | Total number of pages. |
| `boundaryCount` | `number` | `1` | How many page numbers to always show at the start and end of the range. |
| `siblingCount` | `number` | `1` | How many page numbers to show on each side of the current page. |
| `disabled` | `boolean` | `false` | Disables every control. |
| `label` | `string` | `'pagination'` | Accessible label for the `nav` landmark. |

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Pagination } from 'vue-kora'

const page = ref(1)
</script>

<template>
  <Pagination v-model="page" :total-pages="20" />
</template>
```

Pages far from the current one and from the start/end boundary collapse into a non-interactive ellipsis, so the control stays a manageable width regardless of `totalPages`.

## Accessibility notes

- Rendered as a `<nav aria-label="pagination">` landmark wrapping a `<ul>` of page buttons — there's no official WAI-ARIA pagination pattern, so this follows the common convention used by GOV.UK and other accessible implementations.
- The current page button carries `aria-current="page"`; every page button has an `aria-label` (e.g. `"Page 4"`) so its announced name doesn't depend on visible digits alone.
- Previous/Next controls are native `<button>` elements, disabled (via the `disabled` attribute, not just visually) at the first/last page.
- Ellipsis glyphs are `aria-hidden="true"` and never focusable.
