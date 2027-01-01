# vue-kora component docs

Static reference for every v1.0 component — what it looks like, when to reach for it, its full API, and how to use it correctly (including the accessibility behavior that's already built in, so you don't have to wire it up yourself).

For an interactive, live-editable version of the same components, run `npm run storybook` instead — these pages are the skimmable, no-server-required counterpart.

## Components

| Component | Use it for |
| --- | --- |
| [Button](./components/button.md) | Triggering an action or navigating, as a `<button>` or `<a>` |
| [Card](./components/card.md) | Grouping related content into a bordered, elevated surface |
| [Input](./components/input.md) | A single-line labeled text field with validation messaging |
| [Checkbox](./components/checkbox.md) | A binary or tri-state (indeterminate) toggle in a form |
| [RadioGroup](./components/radio-group.md) | Choosing exactly one option from a visible set |
| [Switch](./components/switch.md) | An immediate on/off setting, outside a form-submit flow |
| [Tooltip](./components/tooltip.md) | A short supplementary hint tied to another element |
| [Tabs](./components/tabs.md) | Switching between multiple panels of content in place |
| [Select](./components/select.md) | Choosing one value from a list, with a custom-styled trigger |
| [Modal](./components/modal.md) | Interrupting the page for a focused task or confirmation |
| [Toast](./components/toast.md) | A transient, non-blocking status message |
| [Badge](./components/badge.md) | A small pill-shaped label for status, category, or count |
| [Avatar](./components/avatar.md) | A circular image representing a person, with an initials fallback |
| [Progress](./components/progress.md) | Communicating task completion, determinate or indeterminate |
| [Textarea](./components/textarea.md) | A labeled multi-line text field with validation messaging |
| [Breadcrumb](./components/breadcrumb.md) | A navigation trail showing the current page's location in a hierarchy |

## Shared conventions across every component

- **Theming**: every component only reads `var(--kora-*)` CSS custom properties — nothing is hardcoded. Import `vue-kora/style.css` once, then override any `--kora-*` variable under `[data-theme='light']` / `[data-theme='dark']` to restyle the whole library. See the main [README](../README.md#theming) for the full token list.
- **v-model**: everywhere a component holds state a consumer needs to own (`Checkbox`, `Switch`, `Input`, `Select`, `Tabs`, `Modal`), it exposes that state via `modelValue` / `update:modelValue`, so standard `v-model` works.
- **Labeling**: every form-like component (`Input`, `Checkbox`, `Switch`, `Select`) takes a `label` prop rather than expecting you to wire up `<label for>` yourself — the id association is generated and handled internally.
- **No global CSS leakage**: each component's styles are Vue `<style scoped>` blocks, so including vue-kora never affects unrelated markup in your app.
