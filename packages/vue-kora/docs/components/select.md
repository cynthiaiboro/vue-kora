# Select

![Select](../assets/select.png)

A custom-styled dropdown for choosing one value from a list, built as a `role="combobox"` trigger plus a `role="listbox"` popup rather than a native `<select>` — which is what lets it be styled consistently across browsers while still behaving like a real listbox for keyboard and screen reader users.

## When to use it

Use `Select` when you need a styled dropdown and don't want the browser's native, unstyleable `<select>` popup. If you don't need custom styling and want the absolute simplest, most broadly-compatible option (including on older assistive tech), a native `<select>` is still a reasonable choice — `Select` is for when visual consistency with the rest of your UI matters more than that.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `modelValue` | `string \| null` | `null` | v-model binding — the selected option's `value` |
| `options` | `SelectOption[]` | — | **Required.** See shape below |
| `label` | `string` | — | **Required.** Accessible name for the control |
| `placeholder` | `string` | `'Select an option'` | Shown when `modelValue` is `null` |
| `disabled` | `boolean` | `false` | |

```ts
interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}
```

## Emits

| Event | Payload |
| --- | --- |
| `update:modelValue` | `string` |

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Select } from 'vue-kora'

const fruit = ref<string | null>(null)
const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
]
</script>

<template>
  <Select v-model="fruit" label="Favorite fruit" :options="options" />
</template>
```

With a disabled option (e.g. temporarily out of stock):

```vue
<template>
  <Select
    v-model="fruit"
    label="Favorite fruit"
    :options="[
      { value: 'apple', label: 'Apple' },
      { value: 'date', label: 'Date', disabled: true },
    ]"
  />
</template>
```

## Keyboard support

| Key | Behavior |
| --- | --- |
| `Enter` / `Space` | Opens the listbox if closed; commits the highlighted option if open |
| `↓` / `↑` | Opens the listbox if closed; otherwise moves the highlighted option |
| `Home` / `End` | Jumps to the first/last option (while open) |
| Any letter | Typeahead — jumps to the next option whose label starts with what you've typed so far |
| `Escape` | Closes without changing the selection |
| `Tab` | Closes the listbox and moves focus onward as normal |

Clicking anywhere outside the control also closes it without changing the selection.

## Accessibility notes

- The trigger is `role="combobox"` (not a plain button) — this is required, not stylistic: `aria-activedescendant` (used to tell assistive tech which option is currently highlighted) is only a valid attribute on roles that support it, like `combobox`. Attaching it to a plain `role="button"` trigger would be flagged by automated accessibility checkers (axe's `aria-allowed-attr` rule) and mishandled by actual screen readers.
- `aria-activedescendant` means focus visually stays on the trigger the whole time the listbox is open — the browser never has to move real DOM focus into the popup, which is what lets typeahead and arrow-key highlighting feel instant.
- Disabled options are skipped by both arrow-key navigation and typeahead, and are not selectable by click.
