# Avatar

![Avatar](../assets/avatar.png)

A circular image representing a person, with an automatic initials fallback when there's no image to show.

## When to use it

Use `Avatar` wherever you'd represent a user or account visually — user menus, comment authors, member lists. Pass `src` for a photo; when it's omitted, or the image fails to load, `Avatar` falls back to showing initials derived from `name`.

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `src` | `string` | — | Image URL. Falls back to initials when omitted or on load error |
| `name` | `string` | — | Used to derive the initials fallback and as the default accessible label |
| `alt` | `string` | — | Accessible label override; falls back to `name` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | |

## Usage

```vue
<script setup lang="ts">
import { Avatar } from 'vue-kora'
</script>

<template>
  <Avatar src="/users/ada.png" name="Ada Lovelace" />
  <Avatar name="Grace Hopper" size="lg" />
  <Avatar name="Katherine Johnson" size="sm" />
</template>
```

## Accessibility notes

- Whichever is rendered — image or fallback — carries an accessible name: the `<img>` gets `alt`, and the initials fallback is a `role="img"` element with `aria-label`, both sourced from `alt` (or `name` when `alt` isn't given). The visible initials text inside the fallback is `aria-hidden`, since the `aria-label` on its parent already provides the accessible name and announcing both would be redundant.
- An image load failure (bad URL, network error) automatically swaps to the initials fallback rather than leaving a broken-image icon on screen.
