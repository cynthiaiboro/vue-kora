# Breadcrumb

![Breadcrumb](../assets/breadcrumb.png)

A navigation trail showing where the current page sits within a site's hierarchy, with links back up to each ancestor.

## When to use it

Use `Breadcrumb` above a page's main content when that page is nested more than one level deep (e.g. under a category or section) and users benefit from a quick way back to an ancestor. For a single-level site or a page reachable directly from the top nav, it's unnecessary.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `items` | `BreadcrumbItem[]` | — | Ordered crumbs from root to current page. Each is `{ label: string; href?: string }`. |
| `separator` | `string` | `'/'` | Character(s) rendered between crumbs, hidden from assistive tech. |

The last entry in `items` always renders as the current page — as plain text with `aria-current="page"` — even if it has an `href`. Any earlier entry without an `href` renders as plain, unlinked text (e.g. for a segment that isn't navigable).

## Usage

```vue
<script setup lang="ts">
import { Breadcrumb } from 'vue-kora'

const items = [
  { label: 'Home', href: '/' },
  { label: 'Components', href: '/components' },
  { label: 'Breadcrumb' },
]
</script>

<template>
  <Breadcrumb :items="items" />
</template>
```

## Accessibility notes

- Renders a `<nav aria-label="breadcrumb">` landmark wrapping an `<ol>`, following the [WAI-ARIA breadcrumb pattern](https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/).
- The current page is marked with `aria-current="page"` and is never a link, even if `items` supplies an `href` for it.
- Separator glyphs are rendered in a `<span aria-hidden="true">` so assistive tech announces only the crumb labels, not the decorative punctuation between them.
