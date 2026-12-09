# Progress Log

## Session 1 — 2026-12-09

- Confirmed scope with user: 10 core components, CSS-var theming, Playwright visual regression, Vitest unit tests.
- Checked npm availability: kora-ui taken, switched to vue-kora.
- Scaffolded repo: package.json (lib exports, ESM+CJS+dts), tsconfig(s), vite.config.ts (lib mode), eslint flat config, prettier, gitignore.
- Built design token system (color/spacing/typography/shadow/z-index) compiled to src/styles/tokens.css via scripts/build-tokens.ts, light/dark via [data-theme].
- Built shared composables: useId, useClickOutside, useFocusTrap (with watch-based activate/deactivate for persistently-mounted components), useRovingIndex, useToast.
- Built all 10 v1 components with Vitest unit+a11y tests and Storybook stories: Button, Card, Input, Checkbox, Switch, Tooltip, Tabs (compound: Tabs/TabList/Tab/TabPanel), Select (custom combobox listbox), Modal (focus trap/Esc/scroll-lock/Teleport), Toast (ToastContainer + useToast, aria-live).
- All 68 unit/a11y tests pass. Typecheck and lint clean.
- Storybook configured (vue3-vite framework, addon-a11y, light/dark theme toolbar decorator) — builds cleanly, all 26 stories render.
- Playwright visual regression configured (playwright.visual.config.ts, tests/visual/stories.spec.ts dynamically generates a screenshot test per story x theme from storybook-static/index.json). Generated and verified 52 baseline screenshots, re-run confirms stable diffs.
- Vite library build verified: dist/ produces vue-kora.mjs, vue-kora.cjs, index.d.ts (+ per-component .d.ts), style.css. Confirmed ESM import resolves all 10 components + useToast.
- CI workflow (.github/workflows/ci.yml): typecheck, lint, unit tests, library build, storybook build, Playwright visual tests.
- README.md and CHANGELOG.md written (v0.1.0).
- Did NOT run npm publish — awaiting explicit user go-ahead per plan.
- Did NOT create a git commit yet — repo was git-init'd but nothing committed; awaiting user confirmation since commits should only happen when requested.

## Key bugs found & fixed during build
- color.ts dark palette referenced `red[300]` which didn't exist — added the shade.
- vite-plugin-dts picked up scripts/build-tokens.ts and emitted flat/wrong dist/*.d.ts — fixed by scoping dts plugin to tsconfig.build.json + include:['src'].
- Select trigger needed `role="combobox"` (not a plain button) — axe flagged aria-activedescendant as disallowed on role=button.
- useFocusTrap's getFocusable() filtered on `offsetParent`, which jsdom never computes — broke initial-focus-on-open in tests; removed that filter and added tabindex="-1" fallback on the dialog container.
- axe color-contrast rule disabled in Vitest setup (needs canvas, unsupported in jsdom); real contrast checked via Storybook's addon-a11y instead.
- @vue/test-utils does not query into Teleport'd content via wrapper.find() — Modal/Toast tests query document.body directly instead.

## Remaining / deferred (by design, not blockers)
- v1.1 components (Radio, Badge, etc.) — intentionally deferred to a later npm release per user's request.
- npm publish — pending explicit user confirmation.
