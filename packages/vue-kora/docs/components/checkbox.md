# Checkbox

![Checkbox](../assets/checkbox.png)

A binary (and optionally tri-state) toggle, rendered as a real native `<input type="checkbox">` under custom styling — so all native checkbox behavior (form submission, `:checked` CSS, browser autofill) keeps working.

## When to use it

Use `Checkbox` inside forms, especially where the value should be submitted as part of a native form or where you want standard checkbox semantics (as opposed to `Switch`, which is for an immediate setting change outside a submit flow — see the [Switch docs](./switch.md) for that distinction).

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | `false` | v-model binding |
| `indeterminate` | `boolean` | `false` | Visual/semantic "mixed" state only — does **not** change `modelValue`. Typically used for a "select all" checkbox whose children are partially selected |
| `disabled` | `boolean` | `false` | |
| `label` | `string` | — | Rendered inside the same `<label>` as the input |

## Emits

| Event | Payload |
| --- | --- |
| `update:modelValue` | `boolean` |

## Usage

Basic checkbox:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Checkbox } from 'vue-kora'

const acceptedTerms = ref(false)
</script>

<template>
  <Checkbox v-model="acceptedTerms" label="I accept the terms and conditions" />
</template>
```

"Select all" with indeterminate state — note `indeterminate` is purely visual, so you compute it yourself from the children's state and still drive the actual "select all" toggle through `modelValue`:

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'
import { Checkbox } from 'vue-kora'

const items = ref([
  { label: 'Item 1', done: true },
  { label: 'Item 2', done: false },
  { label: 'Item 3', done: false },
])

const allDone = computed(() => items.value.every((i) => i.done))
const someDone = computed(() => items.value.some((i) => i.done))

function toggleAll(value: boolean) {
  items.value.forEach((i) => (i.done = value))
}
</script>

<template>
  <Checkbox
    :model-value="allDone"
    :indeterminate="someDone && !allDone"
    label="Select all"
    @update:model-value="toggleAll"
  />
  <Checkbox v-for="item in items" :key="item.label" v-model="item.done" :label="item.label" />
</template>
```

## Accessibility notes

- `indeterminate` sets `aria-checked="mixed"` (via the native DOM `indeterminate` property) so screen readers announce the partial state correctly, rather than just reading it as unchecked.
- The label click target covers both the box and the text (it's a real `<label>` wrapping both), so the clickable area is larger than just the 18×18px box — useful for touch and for anyone with limited pointer precision.
- Space toggles the checkbox via native input behavior; no custom keydown handling was needed or added.
