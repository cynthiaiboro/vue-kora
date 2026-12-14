# Tooltip

![Tooltip](../assets/tooltip.png)

A short supplementary hint that appears on hover or keyboard focus, positioned relative to a trigger element you provide.

## When to use it

Use `Tooltip` for a brief clarification of another element — what an icon-only button does, what a truncated piece of text actually says, units for a number. Don't put essential information in a tooltip: it's invisible until hover/focus, so anything a user *needs* to complete a task should be visible by default instead.

`Tooltip` does not render its own trigger element — you provide it via the default slot, and bind the `describedby` id it hands you to your trigger's `aria-describedby`. This is deliberate: the trigger can be a `Button`, a plain icon, a piece of text, anything — `Tooltip` just needs to be told which element to attach the hint to.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `text` | `string` | — | **Required.** The tooltip's content |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Which side of the trigger it appears on |
| `openDelay` | `number` | `200` | Milliseconds of hover/focus before it appears, to avoid flicker on quick mouse passes |

## Slots

| Slot | Scope | Notes |
| --- | --- | --- |
| default | `{ describedby: string }` | Bind this id to your trigger element's `aria-describedby` |

## Usage

```vue
<script setup lang="ts">
import { Tooltip, Button } from 'vue-kora'
</script>

<template>
  <Tooltip text="Download as PDF">
    <template #default="{ describedby }">
      <Button :aria-describedby="describedby">⬇</Button>
    </template>
  </Tooltip>
</template>
```

With a non-Button trigger (any element works, as long as you forward `describedby`):

```vue
<template>
  <Tooltip text="Price includes VAT" placement="right">
    <template #default="{ describedby }">
      <span :aria-describedby="describedby" tabindex="0" style="cursor: help;">$42 ⓘ</span>
    </template>
  </Tooltip>
</template>
```

## Accessibility notes

- The tooltip text is `role="tooltip"`, and the trigger must carry `aria-describedby` pointing at it — that's why the slot hands you the id instead of rendering the trigger itself, since `Tooltip` can't know in advance what element you want described.
- It opens on **both** `mouseenter`/`mouseleave` and `focusin`/`focusout` — keyboard users tabbing to the trigger see the same hint mouse users get on hover, which is easy to forget if you build a tooltip from scratch with only mouse events.
- `Escape` dismisses it while open, matching the expected behavior for any transient overlay.
- `tabindex="0"` is required on non-interactive trigger elements (like the `<span>` example above) so they can actually receive focus — native elements like `Button` already have this.
