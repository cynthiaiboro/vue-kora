# Toast

![Toast](../assets/toast.png)

A transient, non-blocking status message — "saved successfully," "upload failed," that kind of thing. Composed of a single `ToastContainer` you mount once, plus a `useToast()` composable you call from anywhere to queue a message.

## When to use it

Use a toast for feedback about something that just happened, where the user doesn't need to actively acknowledge it to continue (contrast with `Modal`, which blocks until dismissed). Don't put anything critical in a toast — it disappears on its own by default, so if the user needs to be certain they saw it, use a `Modal` or a persistent inline message instead.

## Setup

Mount `ToastContainer` once, near your app root (it teleports itself to `document.body`, so placement in your template doesn't matter):

```vue
<!-- App.vue -->
<script setup lang="ts">
import { ToastContainer } from 'vue-kora'
</script>

<template>
  <RouterView />
  <ToastContainer />
</template>
```

Then call `toast()` from `useToast()` anywhere in your app — no provider, injection, or prop-drilling required, since the queue is a module-level singleton shared by every call site:

```vue
<script setup lang="ts">
import { useToast } from 'vue-kora'

const { toast } = useToast()

async function save() {
  await api.save()
  toast('Changes saved successfully.', { variant: 'success' })
}
</script>
```

## `useToast()` API

| Return value | Type | Notes |
| --- | --- | --- |
| `toast(message, options?)` | `(string, ToastOptions?) => string` | Queues a toast; returns its id |
| `dismiss(id)` | `(string) => void` | Removes a toast early, e.g. in response to another user action |
| `toasts` | `ToastItem[]` (reactive) | The current queue, if you need to render it yourself instead of `ToastContainer` |

```ts
interface ToastOptions {
  variant?: 'info' | 'success' | 'warning' | 'danger' // default: 'info'
  duration?: number // ms before auto-dismiss, default 5000; 0 disables auto-dismiss
}
```

## Usage

```ts
const { toast } = useToast()

toast('Here is some information.') // default variant + duration
toast('Changes saved successfully.', { variant: 'success' })
toast('Your session will expire soon.', { variant: 'warning', duration: 10000 })
toast('Something went wrong.', { variant: 'danger', duration: 0 }) // stays until dismissed
```

Dismissing manually before the timer fires (e.g. once a retried action succeeds):

```ts
const id = toast('Retrying…', { duration: 0 })
await retry()
dismiss(id)
toast('Succeeded on retry.', { variant: 'success' })
```

## Accessibility notes

- `ToastContainer` renders an `aria-live="polite"` region, so new toasts are announced by screen readers without stealing focus — the user keeps whatever they were doing and simply hears the update, the same way sighted users see it appear without their attention being forced away.
- `aria-atomic="true"` on the live region means the whole toast's text is read as one announcement rather than announcing only the diff, which matters because toasts are added as whole new elements, not incremental text edits.
- Each toast still has a manual dismiss button (reachable by keyboard) — auto-dismiss alone isn't sufficient, since a screen reader user may still be reading the current toast (or something else entirely) when the timer fires.
