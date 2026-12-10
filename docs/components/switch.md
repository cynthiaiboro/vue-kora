# Switch

![Switch](../assets/switch.png)

An on/off toggle built as a `role="switch"` button, for settings that take effect immediately — as opposed to `Checkbox`, which represents a value you'll submit later as part of a form.

## When to use it

Use `Switch` for things like "dark mode", "enable notifications", or any setting that applies the instant it's toggled. Use [`Checkbox`](./checkbox.md) instead when the value is part of a form that gets submitted, or when you need tri-state/indeterminate behavior — `Switch` is strictly binary.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | `false` | v-model binding |
| `disabled` | `boolean` | `false` | |
| `label` | `string` | — | Doubles as the accessible name via `aria-labelledby` |

## Emits

| Event | Payload |
| --- | --- |
| `update:modelValue` | `boolean` |

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Switch } from 'vue-kora'

const notificationsEnabled = ref(true)
</script>

<template>
  <Switch v-model="notificationsEnabled" label="Enable notifications" />
</template>
```

Reacting immediately to the change, rather than just storing it:

```vue
<script setup lang="ts">
import { Switch } from 'vue-kora'
import { useTheme } from './useTheme'

const { isDark, setDark } = useTheme()
</script>

<template>
  <Switch :model-value="isDark" label="Dark mode" @update:model-value="setDark" />
</template>
```

## Accessibility notes

- `Switch` is a `<button role="switch">`, not a checkbox — this matters because a switch's accessible state is `aria-checked` ("on"/"off" semantics), which is the pattern screen readers expect for an immediate-effect toggle, distinct from a checkbox's "checked" semantics for a form value.
- The label is linked via `aria-labelledby` rather than a wrapping `<label>` (since the control is a `<button>`, not an `<input>`), but clicking the label text still toggles the switch — both the control and its label share the same click handler.
- Space and Enter both activate it, since it's a native `<button>` under the hood.
