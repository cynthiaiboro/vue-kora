# Accordion

![Accordion](../assets/accordion.png)

A compound component for stacking collapsible header/panel pairs. `Accordion` is the provider
(open-state tracking + arrow-key navigation between headers); `AccordionItem` is a single
header/panel pair and must be used inside it.

## When to use it

Use `Accordion` to let users scan a set of headings and expand only the ones they need, without
leaving the page (unlike [`Tabs`](./tabs.md), which shows exactly one panel at a time and switches
between them rather than stacking).

## Props

### `Accordion`

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `modelValue` | `string \| string[]` | — | v-model binding. A `string` (or `undefined` when closed) for `type="single"`, a `string[]` for `type="multiple"` |
| `type` | `'single' \| 'multiple'` | `'single'` | Whether at most one item can be open at a time, or several at once |
| `collapsible` | `boolean` | `true` | For `type="single"`: whether the open item can be collapsed, leaving none open |
| `disabled` | `boolean` | `false` | Disables every item in the accordion |

### `AccordionItem`

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value` | `string` | — | Required. The value this item represents |
| `header` | `string` | — | Trigger label text; overridden by the `header` slot when provided |
| `disabled` | `boolean` | `false` | Disables this item individually, in addition to the group's `disabled` |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | Heading level the trigger button is wrapped in (`h2`-`h6`) — set this to match the item's position in the surrounding document outline |

## Slots

### `AccordionItem`

| Slot | Notes |
| --- | --- |
| `header` | Trigger content; falls back to the `header` prop |
| default | Panel content, shown when the item is open |

## Emits

| Event | Payload | Fired on |
| --- | --- | --- |
| `update:modelValue` | `string \| string[] \| undefined` | `Accordion`, when an item is toggled by click or keyboard activation |

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Accordion, AccordionItem } from 'vue-kora'

const open = ref('shipping')
</script>

<template>
  <Accordion v-model="open">
    <AccordionItem value="shipping" header="What are the shipping options?">
      Standard shipping takes 3-5 business days. Express shipping arrives next business day.
    </AccordionItem>
    <AccordionItem value="returns" header="What is the return policy?">
      Items can be returned within 30 days of delivery for a full refund.
    </AccordionItem>
  </Accordion>
</template>
```

Allow several sections open at once:

```vue
<template>
  <Accordion v-model="open" type="multiple">
    <AccordionItem value="shipping" header="Shipping">...</AccordionItem>
    <AccordionItem value="returns" header="Returns">...</AccordionItem>
  </Accordion>
</template>
```

## Accessibility notes

- Follows the [WAI-ARIA Accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/):
  each trigger is a real `<button>` wrapped in a heading element (`headingLevel` controls which),
  with `aria-expanded` reflecting open state and `aria-controls` pointing at its panel.
- Triggers stay in the normal Tab order; `ArrowDown`/`ArrowUp` move focus between headers (without
  toggling them), and `Home`/`End` jump to the first/last enabled header — an enhancement on top of
  Tab navigation, not a replacement for it.
- Keyboard navigation skips individually-disabled items, matching `RadioGroup`'s convention.
- `Accordion`'s own `disabled` prop disables every item; an `AccordionItem`'s own `disabled` prop
  disables just that one.
