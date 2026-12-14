# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

Vue 3 (`<script setup lang="ts">`) + TypeScript (strict) + Vite (library mode) + Storybook 8 (vue3-vite framework) + Vitest + @vue/test-utils + axe-core + Playwright (visual regression only). No CSS framework — styling is scoped `<style>` blocks consuming generated CSS custom properties. Package manager: **npm workspaces** (monorepo, not pnpm — see "Repository shape" below for why).

## Repository shape

This is an **npm workspaces monorepo**, root `package.json` is `"private": true` and only declares `"workspaces": ["packages/*"]` — nothing is built or published from the root itself.

```
packages/
  vue-kora/    # the published component library (name: "vue-kora" on npm) — this is where almost all day-to-day work happens
  shared/      # @vue-kora/shared — PRIVATE, unpublished. Design tokens only, consumed by vue-kora via the workspace protocol.
```

`packages/nuxt/` (the `@vue-kora/nuxt` module), `apps/docs/`, `apps/marketing/`, and `examples/*` do not exist yet — they get created at the start of whichever future phase actually needs them, not preemptively. Don't create empty scaffolding for them speculatively.

Root-level files that apply repo-wide: `eslint.config.js`, `.prettierrc.json`, `.editorconfig`, `.gitignore`, `.github/workflows/ci.yml`, `vercel.json`, `LICENSE`, this file, and `.claude/skills/`. Everything else package-specific lives inside `packages/vue-kora/` (its own `package.json`, `README.md`, `CHANGELOG.md`, `vite.config.ts`, `tsconfig*.json`, `playwright.visual.config.ts`, `.storybook/`).

## Commands

Run from the **repo root** unless noted. Most package-level scripts need `--workspace=vue-kora` (or `--workspace=@vue-kora/shared`) since there's no single top-level `package.json` with those scripts anymore.

```bash
npm install                                   # installs for the whole workspace tree — always run at root, never inside packages/vue-kora
npm run lint                                  # eslint . — root config, lints every package at once
npm run format                                # prettier --write . — same, repo-wide

npm run dev --workspace=vue-kora              # Vite dev server
npm run build --workspace=vue-kora            # typecheck (vue-tsc) + library build → packages/vue-kora/dist/ (ESM, CJS, .d.ts)
npm run typecheck --workspace=vue-kora        # vue-tsc -p tsconfig.build.json --noEmit

npm run test --workspace=vue-kora             # vitest run (all unit + a11y tests)
npm run test:watch --workspace=vue-kora       # vitest watch mode
npx vitest run src/components/Button --root packages/vue-kora   # run a single component's tests directly
npm run test --workspace=vue-kora -- -t "emits click"           # filter by test name

npm run tokens:build                          # regenerate packages/vue-kora/src/styles/tokens.css from packages/shared/src/*.ts — run after editing any token file. This is aliased at root AND inside vue-kora's own package.json; either works.
npm run docs:screenshots --workspace=vue-kora # regenerate packages/vue-kora/docs/assets/*.png — run after a visual change to a component covered in docs/

npm run storybook --workspace=vue-kora        # Storybook dev server on :6006
npm run build-storybook --workspace=vue-kora  # static build → packages/vue-kora/storybook-static/ (required before visual tests)
npm run test:visual --workspace=vue-kora      # builds Storybook, then runs Playwright screenshot diffs
npm run test:visual:update --workspace=vue-kora   # same, but rewrites baseline screenshots (run after an intentional visual change)
```

CI (`.github/workflows/ci.yml`) runs: `npm ci` (root) → lint (root) → typecheck → unit tests → library build → storybook build → Playwright visual tests (last four all `--workspace=vue-kora`), in that order. Deployment (`vercel.json`, root) builds and serves `packages/vue-kora/storybook-static/` — this is the live portfolio link (`vue-kora.vercel.app`); don't change its build output path without also checking the Vercel project settings still line up.

## Architecture

**`packages/vue-kora` is a component library, not an app.** Everything under its `src/` is published; `src/index.ts` is the public barrel — any new component must be re-exported there or consumers can't import it.

Every component also needs a matching `packages/vue-kora/docs/components/<name>.md` page (screenshot, props/emits/slots tables, usage examples, accessibility notes) and an entry in `packages/vue-kora/docs/README.md`'s component table — these are the static, no-server-required counterpart to Storybook, and a new component isn't "done" until both exist. Regenerate the screenshot with `npm run docs:screenshots --workspace=vue-kora` after adding or visually changing a component (edit `packages/vue-kora/scripts/capture-doc-screenshots.mjs` to add the new story id if it's a new component).

### Component folder convention

Every component lives in `packages/vue-kora/src/components/<Name>/` with this fixed shape:

```
<Name>.vue          # <script setup lang="ts"> implementation
<Name>.types.ts     # exported prop/option interfaces — NOT inlined in the .vue file
<Name>.spec.ts       # Vitest: rendering, emits, keyboard behavior, one axe a11y check per meaningful state
<Name>.stories.ts    # Storybook stories, tagged ['autodocs']
index.ts             # re-exports the component + its types
```

**Why types live in a sibling `.ts` file:** `<script setup>` SFCs don't reliably re-export named types through vue-tsc's declaration output — an interface declared inside the SFC doesn't surface in `dist/*.d.ts`. Defining it in `<Name>.types.ts` and importing it into both the `.vue` file and `index.ts` sidesteps that.

Compound components (multiple related pieces sharing state) go in one folder with a shared context module, e.g. `packages/vue-kora/src/components/Tabs/`: `Tabs.vue` (provider), `TabList.vue`, `Tab.vue`, `TabPanel.vue`, and `TabsContext.ts` (the `provide`/`inject` key + shape). `Select` and `Modal` are single-file despite being complex, since they don't need to expose internal slots to consumers.

### Design tokens → CSS variables (`packages/shared`)

`packages/shared/src/{color,scale}.ts` are the single source of truth for design values, and that package is **private and never published** — it exists purely so the token values can eventually be shared with `apps/docs` and `apps/marketing` once those exist, without duplicating the color/spacing/typography numbers. `packages/shared/src/build-tokens.ts` compiles them into `packages/vue-kora/src/styles/tokens.css`, emitting `--kora-*` custom properties under `:root`/`[data-theme='light']` and `[data-theme='dark']`. **Never hand-edit `tokens.css`** — it's generated by `npm run tokens:build`. `packages/vue-kora` depends on `@vue-kora/shared` only as a devDependency (for this build-time step); no component imports it at runtime — components only ever reference `var(--kora-*)` in their `<style>` blocks, never the TS token objects directly, so theming works for consumers who override the CSS variables without needing the token package at all.

### Shared composables (`packages/vue-kora/src/composables/`)

Cross-cutting interaction logic is factored out rather than duplicated per component:
- `useId` — stable unique ids for label/aria association
- `useFocusTrap(container, active)` — Tab-cycle trapping + focus restore; watches `active` reactively (not just on mount) because components like `Modal` stay mounted and toggle visibility rather than being destroyed/recreated
- `useClickOutside` — pointerdown-outside detection (used by `Select`)
- `useRovingIndex` — arrow/home/end key → active-index mapping (the pattern `Tabs`' `TabList` and `Select` both implement by hand for their specific DOM needs)
- `useToast` — module-level singleton reactive queue consumed by `ToastContainer`; `toast()` can be called from anywhere without prop-drilling or requiring a provider

### Accessibility is structural, not a pass at the end

Every interactive component implements a specific WAI-ARIA Authoring Practices pattern deliberately:
- `Select`'s trigger is `role="combobox"` (not a plain button) — axe's `aria-allowed-attr` rule rejects `aria-activedescendant` on `role="button"`.
- `Modal` uses `Teleport to="body"`, `role="dialog"` + `aria-modal`, locks `document.body.style.overflow`, and relies on `useFocusTrap` for Tab-cycling and focus-return-on-close.
- `Tabs` uses roving `tabindex` (`0` on the active tab, `-1` on the rest) with arrow-key handling in `TabList`'s `@keydown`, not individual `Tab` listeners.
- `ToastContainer` is teleported to `body` with an `aria-live="polite"` region; `Tooltip` exposes a `describedby` scoped-slot prop the consumer must bind to `aria-describedby` on their own trigger element (Tooltip doesn't own the trigger markup).

When writing a component's `.spec.ts`, follow the existing pattern: mount, assert the ARIA attributes/roles directly, simulate the real keyboard/mouse events, and end with at least one `axe(wrapper.element)` / `axe(document.body)` assertion via the `toHaveNoViolations()` matcher from `packages/vue-kora/tests/axe.ts`.

### Testing quirks worth knowing before debugging a failure

- **Teleported content isn't found by `wrapper.find()`.** `@vue/test-utils` doesn't search into `<Teleport>` output. Modal and Toast specs query `document.body.querySelector(...)` directly instead — see `Modal.spec.ts` / `ToastContainer.spec.ts` for the pattern.
- **jsdom has no layout engine**, so `offsetParent`-based visibility checks always return `null`. Don't add visibility filtering based on `offsetParent`/`getBoundingClientRect` to focus-management code — it breaks silently under test even though it's fine in a real browser.
- **axe's `color-contrast` rule is disabled in `tests/setup.ts`** because it needs `<canvas>`, which jsdom doesn't implement. Real contrast is caught via Storybook's `@storybook/addon-a11y` instead, not in the Vitest suite.

### Visual regression test generation

`packages/vue-kora/tests/visual/stories.spec.ts` does not hardcode a story list — it reads `storybook-static/index.json` (produced by `build-storybook`) at test-collection time and generates one Playwright test per `(story, theme)` pair automatically. Adding a new `.stories.ts` file or a new named export is automatically picked up; nothing else needs updating. Baselines live in `packages/vue-kora/tests/visual/__screenshots__/`.

## Longer-term product direction

Vue Kora is being grown from a single-package component library into a full open-source product: `packages/vue-kora` (core, done — 10 components) → `packages/nuxt` (official Nuxt module, not started) → `apps/docs` (real documentation site using the actual package, not started) → `apps/marketing` (product landing page, not started) → `examples/*` (polished Vue+Vite and Nuxt example apps, not started). Each of those is its own future phase with its own plan — don't assume they exist or start building toward them unless explicitly asked to pick up that phase.

## Release scope (packages/vue-kora v1.0)

Ships 10 components: Button, Card, Input, Checkbox, Switch, Tooltip, Tabs, Select, Modal, Toast — all fully accessible. Radio, Badge, and others are intentionally deferred to a v1.1 release rather than bundled in now. A "full visual/API redesign" pass across these 10 has been approved in principle but not yet planned or started — treat the current components as stable until that work is explicitly scoped.
