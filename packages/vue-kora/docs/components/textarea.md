# Textarea

![Textarea](../assets/textarea.png)

A labeled multi-line text field with built-in help text and error messaging.

## When to use it

Use `Textarea` for free-form, multi-line text entry — comments, descriptions, messages. Like `Input`, `label` is required (not optional) on purpose: every field in this library must have a real accessible name.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | v-model binding |
| `label` | `string` | — | **Required.** Rendered as a real `<label>`, associated via `for`/`id` |
| `placeholder` | `string` | — | |
| `rows` | `number` | `3` | Sets the native `rows` attribute, controlling the visible height |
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
import { Textarea } from 'vue-kora'

const message = ref('')
</script>

<template>
  <Textarea v-model="message" label="Message" placeholder="Write something…" />
</template>
```

With help text:

```vue
<template>
  <Textarea v-model="message" label="Message" help-text="Up to 500 characters." />
</template>
```

With a validation error and a taller field:

```vue
<script setup lang="ts">
import { computed, ref } from 'vue'
import { Textarea } from 'vue-kora'

const message = ref('')
const error = computed(() => (message.value ? undefined : 'Message is required.'))
</script>

<template>
  <Textarea v-model="message" label="Message" :rows="8" :error="error" />
</template>
```

## Accessibility notes

- The label is a real `<label for>` pointing at a generated id, same as `Input`.
- `helpText` and `error` are both wired to the textarea via `aria-describedby`, so assistive tech announces them alongside the field.
- When `error` is set, the error text is also `role="alert"`, so it's announced immediately even if focus hasn't moved.
- The native `resize: vertical` behavior is preserved so users can still resize the field manually.
