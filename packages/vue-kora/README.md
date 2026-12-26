# vue-kora

A themeable, accessible Vue 3 component library built with TypeScript, Vite, and Storybook.

**[Live Storybook →](https://vue-kora.vercel.app)**

- **Accessible by default** — every component follows the relevant [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) pattern, with full keyboard support and automated axe checks in the test suite.
- **Themeable** — all visual values are CSS custom properties generated from a token source; swap `data-theme="dark"` on any ancestor, or override individual tokens, with zero JS.
- **Typed** — every component ships hand-written `.d.ts` declarations alongside its implementation.

## Installation

```bash
npm install vue-kora
```

```ts
// main.ts
import 'vue-kora/style.css'
```

## Usage

```vue
<script setup lang="ts">
import { Button, Input, Modal } from 'vue-kora'
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <Button @click="open = true">Open dialog</Button>
  <Modal v-model="open" title="Example">
    <Input label="Name" />
  </Modal>
</template>
```

## Components

Full usage docs — screenshots, props/emits/slots tables, keyboard behavior, and multiple examples per component — live in [`docs/`](./docs/README.md).

| Component | Notes |
| --- | --- |
| [`Button`](./docs/components/button.md) | variants, sizes, loading/disabled states, optional `href` |
| [`Card`](./docs/components/card.md) | header/body/footer slots, elevation levels |
| [`Input`](./docs/components/input.md) | label, help text, error state wired via `aria-describedby` |
| [`Checkbox`](./docs/components/checkbox.md) | indeterminate state, label association |
| [`RadioGroup` / `Radio`](./docs/components/radio-group.md) | roving tabindex, arrow-key navigation between options |
| [`Switch`](./docs/components/switch.md) | `role="switch"`, keyboard toggle |
| [`Tooltip`](./docs/components/tooltip.md) | hover/focus trigger, escape-dismiss |
| [`Tabs` / `TabList` / `Tab` / `TabPanel`](./docs/components/tabs.md) | roving tabindex, arrow-key navigation |
| [`Select`](./docs/components/select.md) | custom listbox combobox, typeahead, full keyboard support |
| [`Modal`](./docs/components/modal.md) | focus trap, Esc to close, focus returned to trigger, scroll lock |
| [`ToastContainer` + `useToast()`](./docs/components/toast.md) | `aria-live` region, auto/manual dismiss |
| [`Badge`](./docs/components/badge.md) | pill-shaped status/category label, five semantic variants |
| [`Avatar`](./docs/components/avatar.md) | circular image with initials fallback, three sizes |
| [`Progress`](./docs/components/progress.md) | determinate and indeterminate `role="progressbar"` |
| [`Textarea`](./docs/components/textarea.md) | multi-line counterpart to `Input`, same validation wiring |

## Theming

Tokens are defined in `packages/shared/src/{color,scale}.ts` and compiled to CSS variables in `src/styles/tokens.css` via:

```bash
npm run tokens:build
```

Every token is namespaced under `--kora-*` (e.g. `--kora-color-primary`, `--kora-space-4`). Set `data-theme="light"` or `data-theme="dark"` on `<html>` (or any ancestor) to switch themes; omitting the attribute falls back to the user's OS color scheme preference.

To customize the palette for your app, override any `--kora-*` variable after importing `vue-kora/style.css`:

```css
[data-theme='light'] {
  --kora-color-primary: #0ea5e9;
}
```

## Development

```bash
npm install
npm run storybook       # interactive component explorer
npm run test            # Vitest unit + accessibility tests
npm run test:visual     # Playwright screenshot regression tests (builds Storybook first)
npm run build           # typecheck + library build (ESM, CJS, .d.ts)
```

### Testing strategy

- **Unit tests** (Vitest + `@vue/test-utils`): rendering, prop/emit contracts, keyboard interaction.
- **Accessibility tests** (axe-core, run inside the same Vitest files): every component asserts zero automated violations in each meaningful state.
- **Visual regression** (Playwright against a built Storybook): every story is screenshotted in both light and dark themes; diffs over 2% fail the check. Run `npm run test:visual:update` after an intentional visual change to refresh baselines.

## License

MIT
