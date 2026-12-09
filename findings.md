# Findings

- npm registry: `kora-ui` taken (unrelated React dashboard lib). `vue-kora` is available. node v24.18.0, npm 11.16.0 locally.
- axe-core flags `aria-activedescendant` on a plain `role="button"` (aria-allowed-attr violation) — Select's trigger needs `role="combobox"` for the collapsible-listbox pattern to be valid.
- axe's color-contrast rule needs canvas, unsupported in jsdom — disabled that single rule in tests/setup.ts, real contrast checked via Storybook addon-a11y instead.
