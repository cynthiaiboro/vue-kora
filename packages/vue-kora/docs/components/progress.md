# Progress

![Progress](../assets/progress.png)

A bar that communicates the completion of a task, either as a known percentage (determinate) or as ongoing activity with no known completion point (indeterminate).

## When to use it

Use the determinate mode (`value`/`max`) whenever you can compute how far a task has gotten — a file upload, a multi-step wizard. Use `indeterminate` when work is happening but there's no meaningful percentage to report, such as waiting on a network response of unknown duration.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value` | `number` | `0` | Current value. Ignored when `indeterminate` is true |
| `max` | `number` | `100` | Maximum value the bar represents |
| `indeterminate` | `boolean` | `false` | Renders a continuously animated bar with no known completion percentage |
| `label` | `string` | — | Accessible name for the bar, exposed via `aria-label` (there's no visible text label by default) |

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { Progress } from 'vue-kora'

const uploaded = ref(42)
</script>

<template>
  <Progress :value="uploaded" :max="100" label="Upload progress" />
  <Progress indeterminate label="Loading" />
</template>
```

## Accessibility notes

- Renders `role="progressbar"` with `aria-valuenow`/`aria-valuemin`/`aria-valuemax` reflecting `value`/`0`/`max`, so assistive tech can announce the current percentage.
- When `indeterminate` is true, `aria-valuenow`/`aria-valuemin`/`aria-valuemax` are all omitted, per the WAI-ARIA progressbar pattern — a screen reader shouldn't announce a specific percentage for work with no known completion point.
- Since `Progress` has no visible text label by default, pass `label` so it has an accessible name; omit it only when a visible label elsewhere is already associated with the bar via `aria-labelledby` in your own markup.
