# Modal

![Modal](../assets/modal.png)

A focused, interrupting dialog — teleported to `document.body`, with its own backdrop, a trapped focus loop, and automatic focus return when it closes.

## When to use it

Use `Modal` when the user genuinely needs to stop and deal with something before continuing — a destructive-action confirmation, a required short form, a critical alert. Modals are disruptive by design; if the content could just as well live inline or in a non-blocking panel, prefer that instead.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | — | **Required.** v-model binding for open/closed |
| `title` | `string` | — | **Required.** Becomes the dialog's accessible name (rendered as a visible heading too) |
| `closeOnEsc` | `boolean` | `true` | Set `false` to force an explicit choice (e.g. a "changes will be lost" confirmation) |
| `closeOnOutsideClick` | `boolean` | `true` | Set `false` for the same reason |

## Slots

| Slot | Notes |
| --- | --- |
| default | Main dialog content |
| `footer` | Typically action buttons; omitted entirely if not provided |

## Emits

| Event | Payload | Fires when |
| --- | --- | --- |
| `update:modelValue` | `boolean` | Any time the modal closes (✕ button, Escape, backdrop click) |
| `close` | — | Same moments as above, if you need a close hook distinct from the v-model update |

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Modal, Button } from 'vue-kora'

const open = ref(false)
</script>

<template>
  <Button @click="open = true">Delete item</Button>

  <Modal v-model="open" title="Delete item">
    This action cannot be undone. Are you sure you want to delete this item?
    <template #footer>
      <Button variant="ghost" @click="open = false">Cancel</Button>
      <Button variant="danger" @click="confirmDelete">Delete</Button>
    </template>
  </Modal>
</template>
```

Forcing an explicit choice (disable the "easy" dismiss paths):

```vue
<template>
  <Modal v-model="open" title="Unsaved changes" :close-on-esc="false" :close-on-outside-click="false">
    You have unsaved changes. Choose how to proceed.
    <template #footer>
      <Button variant="ghost" @click="discard">Discard</Button>
      <Button @click="save">Save and close</Button>
    </template>
  </Modal>
</template>
```

## Accessibility notes

- Rendered via `<Teleport to="body">` with `role="dialog"` and `aria-modal="true"`, and labeled by its visible title through `aria-labelledby` — so screen readers announce it correctly as a dialog with a name, not just an unlabeled region.
- **Focus is trapped** inside the dialog while it's open: Tab and Shift+Tab cycle only through focusable elements inside the modal, never leaking focus back to the page behind it. On open, focus moves to the first focusable element inside the dialog; on close, it's restored to whatever element had focus before the modal opened (typically the button that triggered it) — you don't need to manage either of those yourself.
- `document.body`'s scroll is locked while any modal is open, so the page behind the dialog can't be scrolled with the mouse wheel while the user's attention (and focus) is meant to be inside the dialog.
- The ✕ close button always works regardless of the `closeOnEsc`/`closeOnOutsideClick` settings — there's always at least one explicit, discoverable way to close the dialog.
