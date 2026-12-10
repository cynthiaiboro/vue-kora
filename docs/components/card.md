# Card

![Card](../assets/card.png)

A bordered, optionally-elevated surface for grouping related content, with optional header and footer regions.

## When to use it

Use `Card` any time you need a visually distinct block on the page — a settings panel, a list item with its own border, a summary tile. It's intentionally unopinionated about what goes inside: the default slot accepts anything.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `elevation` | `'flat' \| 'sm' \| 'md' \| 'lg'` | `'sm'` | Controls box-shadow depth; `flat` has none |
| `noPadding` | `boolean` | `false` | Removes the default internal padding on all regions, for content that manages its own spacing (e.g. an edge-to-edge image) |

## Slots

| Slot | Notes |
| --- | --- |
| `header` | Rendered above a divider; omitted entirely (no empty wrapper) if you don't provide it |
| default | The main body content |
| `footer` | Rendered below a divider; same omit-if-empty behavior as `header` |

## Usage

Simple card, body only:

```vue
<script setup lang="ts">
import { Card } from 'vue-kora'
</script>

<template>
  <Card style="max-width: 320px">
    A short description of something.
  </Card>
</template>
```

With header and footer (e.g. a confirmation-style panel):

```vue
<script setup lang="ts">
import { Card, Button } from 'vue-kora'
</script>

<template>
  <Card style="max-width: 320px">
    <template #header>Upgrade plan</template>
    You'll be billed $12/month starting today.
    <template #footer>
      <Button size="sm">Confirm</Button>
    </template>
  </Card>
</template>
```

Flat, no padding (useful for a card whose only content is an image or another component with its own spacing):

```vue
<template>
  <Card elevation="flat" no-padding>
    <img src="/banner.jpg" alt="" style="display: block; width: 100%;" />
  </Card>
</template>
```

## Accessibility notes

`Card` is a layout primitive, not an interactive widget — it renders plain `<div>`s with no implicit role. If the card as a whole is actually clickable/navigable, wrap it (or its header) in a `Button` with `href`, rather than attaching a click handler to the `Card` itself, so it remains keyboard-operable and has a correct accessible name.
