# Badge

![Badge](../assets/badge.png)

A small, non-interactive pill-shaped label used to call out status, category, or count inline with other content.

## When to use it

Use `Badge` to mark a status (e.g. "Active", "Failed"), categorize an item, or flag a count. It's static text, not an action — for a dismissible or clickable chip, don't use this.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'neutral'` | `'neutral'` | Semantic color variant |

## Usage

```vue
<script setup lang="ts">
import { Badge } from 'vue-kora'
</script>

<template>
  <Badge variant="success">Active</Badge>
  <Badge variant="warning">Pending</Badge>
  <Badge variant="danger">Failed</Badge>
  <Badge variant="primary">New</Badge>
  <Badge>Draft</Badge>
</template>
```

## Accessibility notes

- `Badge` renders as a plain `<span>` with visible text content, so it's announced like any other inline text — no extra ARIA is needed since it conveys no interactive state.
- Color is never the only signal: each variant's label text (e.g. "Failed", "Active") carries the meaning, so the badge remains understandable without relying on color perception.
