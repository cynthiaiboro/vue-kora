# Button

![Button](../assets/button.png)

A clickable trigger for actions and navigation. Renders a native `<button>` by default, or an `<a>` when you pass `href` — so it's keyboard- and screen-reader-accessible either way without you having to think about it.

## When to use it

Use `Button` for anything that performs an action in the current page (submit a form, open a modal, trigger an API call). Pass `href` instead when the "button" actually navigates to another URL — that keeps it a real link (middle-click, "open in new tab", and `Ctrl`/`Cmd`+click all keep working, which they wouldn't if you faked a link with a `<button>` and a click handler).

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger'` | `'primary'` | `danger` is for destructive actions (delete, remove, etc.) |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | |
| `disabled` | `boolean` | `false` | Also sets `aria-disabled` and blocks the `click` emit |
| `loading` | `boolean` | `false` | Shows a spinner, hides the label visually (kept for screen readers), and blocks interaction like `disabled` |
| `href` | `string` | — | When set, renders an `<a>` instead of a `<button>` |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | Ignored when `href` is set |

## Emits

| Event | Payload | Fires when |
| --- | --- | --- |
| `click` | `MouseEvent` | Clicked while not `disabled` and not `loading` |

## Usage

Basic action button:

```vue
<script setup lang="ts">
import { Button } from 'vue-kora'
</script>

<template>
  <Button @click="save">Save changes</Button>
</template>
```

Variants and sizes:

```vue
<template>
  <Button variant="secondary">Secondary</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="danger" @click="remove">Delete</Button>
  <Button size="sm">Small</Button>
  <Button size="lg">Large</Button>
</template>
```

Loading state (e.g. while an async action is in flight):

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Button } from 'vue-kora'

const saving = ref(false)
async function save() {
  saving.value = true
  await api.save()
  saving.value = false
}
</script>

<template>
  <Button :loading="saving" @click="save">Save</Button>
</template>
```

As a link:

```vue
<template>
  <Button href="/pricing">View pricing</Button>
</template>
```

## Accessibility notes

- With `href`, a disabled button gets `tabindex="-1"` and `aria-disabled="true"` rather than a native `disabled` attribute (anchors don't support `disabled`), so it's still correctly skipped by keyboard navigation and screen readers.
- The loading spinner is `aria-hidden`; a visually-hidden "Loading" string is rendered instead so screen reader users get an announcement instead of silence.
- Native `<button>`/`<a>` semantics mean Enter/Space activation, focus styling, and the accessible name all come for free — there's no custom keyboard handling to get wrong here.
