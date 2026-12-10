# Input

![Input](../assets/input.png)

A labeled single-line text field with built-in help text and error messaging.

## When to use it

Use `Input` for any single-line text entry in a form — name, email, search, etc. `label` is required (not optional) on purpose: every field in this library must have a real accessible name, so there's no prop-shaped way to accidentally ship an unlabeled input.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | v-model binding |
| `label` | `string` | — | **Required.** Rendered as a real `<label>`, associated via `for`/`id` |
| `type` | `'text' \| 'email' \| 'password' \| 'number' \| 'search' \| 'tel' \| 'url'` | `'text'` | Maps to the native `<input type>` |
| `placeholder` | `string` | — | |
| `helpText` | `string` | — | Shown below the field when there's no `error` |
| `error` | `string` | — | When set: shown instead of `helpText`, sets `aria-invalid="true"`, and is announced as `role="alert"` |
| `disabled` | `boolean` | `false` | |
| `required` | `boolean` | `false` | Adds a visual `*` and the native `required` attribute |

## Emits

| Event | Payload |
| --- | --- |
| `update:modelValue` | `string` |

## Usage

Basic field:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Input } from 'vue-kora'

const email = ref('')
</script>

<template>
  <Input v-model="email" label="Email address" type="email" placeholder="you@example.com" />
</template>
```

With help text:

```vue
<template>
  <Input v-model="email" label="Email address" help-text="We'll never share your email." />
</template>
```

With a validation error (typically driven by a computed from your own form state):

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'
import { Input } from 'vue-kora'

const email = ref('not-an-email')
const error = computed(() =>
  /.+@.+\..+/.test(email.value) ? undefined : 'Please enter a valid email address.',
)
</script>

<template>
  <Input v-model="email" label="Email address" :error="error" />
</template>
```

## Accessibility notes

- The label is a real `<label for>` pointing at a generated id — never just placeholder text standing in for a label (placeholder text disappears the moment the user types, and isn't reliably announced by all screen readers).
- `helpText` and `error` are both wired to the input via `aria-describedby`, so assistive tech announces them alongside the field — you never need to add `aria-describedby` yourself.
- When `error` is set, the error text is also `role="alert"`, so it's announced immediately even if focus hasn't moved, which matters for errors that appear after a failed submit rather than in response to the user typing in that specific field.
