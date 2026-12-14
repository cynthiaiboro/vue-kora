# RadioGroup

![RadioGroup](../assets/radio-group.png)

A compound component for choosing exactly one option from a set, rendered as real native `<input type="radio">` elements under custom styling. `RadioGroup` is the provider (context + roving-tabindex keyboard handling); `Radio` is the individual option and must be used inside it.

## When to use it

Use `RadioGroup` when the choice is mutually exclusive and all options should be visible at once (unlike [`Select`](./select.md), which is for choosing one value from a list that's collapsed behind a trigger until opened).

## Props

### `RadioGroup`

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `modelValue` | `string` | — | v-model binding; the `value` of the selected `Radio` |
| `name` | `string` | auto-generated | Shared `name` attribute across all radios in the group (native radio grouping) |
| `disabled` | `boolean` | `false` | Disables every radio in the group |
| `orientation` | `'horizontal' \| 'vertical'` | `'vertical'` | Controls both the layout and which arrow keys move selection |
| `label` | `string` | — | Accessible name for the group, set as `aria-label` on the `role="radiogroup"` container |

### `Radio`

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value` | `string` | — | Required. The value this radio represents |
| `disabled` | `boolean` | `false` | Disables this radio individually, in addition to the group's `disabled` |
| `label` | `string` | — | Rendered inside the same `<label>` as the input |

## Emits

| Event | Payload | Fired on |
| --- | --- | --- |
| `update:modelValue` | `string` | `RadioGroup`, when a radio is selected by click or arrow-key navigation |

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { RadioGroup, Radio } from 'vue-kora'

const plan = ref('pro')
</script>

<template>
  <RadioGroup v-model="plan" label="Plan">
    <Radio value="free" label="Free" />
    <Radio value="pro" label="Pro" />
    <Radio value="enterprise" label="Enterprise" />
  </RadioGroup>
</template>
```

Horizontal layout, with one option disabled:

```vue
<template>
  <RadioGroup v-model="size" label="Size" orientation="horizontal">
    <Radio value="sm" label="Small" />
    <Radio value="md" label="Medium" />
    <Radio value="lg" label="Large" disabled />
  </RadioGroup>
</template>
```

## Accessibility notes

- The container is `role="radiogroup"` with `aria-label` (or associate your own visible heading via `aria-labelledby` on the wrapping element), and each `Radio` is a real native `<input type="radio">` sharing one `name` — so native form submission and browser autofill keep working.
- Keyboard behavior follows the WAI-ARIA radio group pattern: only the selected radio (or the first enabled one, if none is selected) is in the Tab order (`tabindex="0"`); the rest are `tabindex="-1"`. Arrow keys (`ArrowUp`/`ArrowDown` when `orientation="vertical"`, `ArrowLeft`/`ArrowRight` when `"horizontal"`) move _and_ select, wrapping at the ends; `Home`/`End` jump to the first/last enabled radio. This matches native `<input type="radio">` group behavior in the browser.
- Keyboard navigation skips individually-disabled radios, matching native radio group behavior.
- `RadioGroup`'s own `disabled` prop disables every radio in the group; a `Radio`'s own `disabled` prop disables just that one.
