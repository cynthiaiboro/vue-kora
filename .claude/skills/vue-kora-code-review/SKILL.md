---
name: vue-kora-code-review
description: Review code changes in the vue-kora component library (Vue 3 + TypeScript accessible design system). Use this whenever reviewing a diff, pull request, or newly written/modified component, composable, story, or test file inside the vue-kora repo — including when the user says "review this", "check my changes", "is this ready to commit", or asks for a second look at a component before merging. Accessibility correctness is the primary thing this skill checks, so trigger it any time ARIA roles, keyboard handling, focus management, or a Select/Modal/Tabs/Toast-style interactive component is touched, even if the user doesn't explicitly ask for a "review."
---

# vue-kora code review

vue-kora exists to demonstrate accessible-by-default component design. A change that works visually but gets the ARIA semantics wrong undermines the entire point of the project — so this review treats accessibility as the primary defect class, not a nice-to-have checklist item. Everything else (folder convention, theming, exports, tests) is secondary but still worth catching before it lands.

Read `CLAUDE.md` at the repo root first if you haven't already this session — it has the authoritative architecture notes (monorepo shape, component folder shape, token system, composables, known test-environment quirks) this skill assumes you know. This is an npm workspaces monorepo: the component library lives in `packages/vue-kora/`, and shared design tokens live in the private, unpublished `packages/shared/` — all paths below are relative to `packages/vue-kora/` unless stated otherwise.

## 1. Accessibility — check this first and most carefully

For every new or modified interactive component, identify which WAI-ARIA Authoring Practices pattern it's implementing (button, combobox/listbox, dialog, tabs, switch, tooltip, live region, etc.) and verify the implementation actually matches that pattern, not just "has some aria attributes":

- **Roles are on the right element and are the *specific* role the pattern calls for.** A common subtle bug in this codebase: a trigger that needs `aria-activedescendant` must have `role="combobox"` (or another role that permits it) — axe's `aria-allowed-attr` rule rejects that attribute on a plain `role="button"`. Check every `aria-*` attribute added against the role it's attached to.
- **State attributes are reactive, not static.** `aria-expanded`, `aria-selected`, `aria-checked`, `aria-current` etc. should be bound to the actual reactive state (`:aria-expanded="open"`), never hardcoded to `"true"`/`"false"` as a string literal unless the state genuinely never changes.
- **Keyboard support is complete for the pattern**, not just the happy path:
  - Listbox/combobox (`Select`-style): ArrowUp/Down moves the active option, Home/End jump to first/last, Enter/Space commits, Escape closes without committing, typeahead doesn't throw on no-match.
  - Dialog (`Modal`-style): focus moves into the dialog on open, Tab/Shift+Tab cycles *within* the dialog without escaping to the rest of the page, Escape closes (unless explicitly disabled via a prop), focus returns to the triggering element on close.
  - Tabs: arrow keys move both focus *and* selection among tabs (roving tabindex — active tab is `tabindex="0"`, the rest `tabindex="-1"`), Home/End jump to first/last tab, the panel is reachable and labelled via `aria-labelledby`/`aria-controls` pointing at generated ids.
  - Toggle-style (`Switch`, `Checkbox`): Space (and for checkboxes, native click/change) toggles, the accessible name comes from an associated `<label>` or `aria-label`, disabled state actually prevents the toggle rather than just dimming it visually.
- **Focus is never silently lost.** If a component removes an element from the DOM (closing a listbox, dismissing a toast, closing a modal) while that element held focus, trace where focus goes next. "Focus falls back to `<body>`" is a bug, not a graceful degradation.
- **Labels and descriptions use real association**, not placeholder text alone — `<label for>`/`id` pairs, `aria-labelledby`, or `aria-describedby`, generated via `useId()` rather than a hardcoded string (hardcoded ids break if the component is ever rendered twice on one page).

When something looks ambiguous, don't guess — open the relevant APG pattern page mentally (or name the pattern in your review comment) and check the implementation against it point by point rather than against general ARIA intuition.

## 2. Component folder convention

Every component folder should keep this shape — flag any deviation:

```
<Name>.vue          # implementation only — no exported prop/option interfaces here
<Name>.types.ts     # the component's exported prop/option interfaces
<Name>.spec.ts      # Vitest tests
<Name>.stories.ts   # Storybook stories, tagged ['autodocs']
index.ts            # re-exports the component (and its types) from the two files above
```

Flag it if:
- Prop/emit types are defined inline inside `<script setup>` instead of in a sibling `.types.ts` file. This isn't just a style nit — `vue-tsc` doesn't reliably surface named interfaces declared inside an SFC into `dist/*.d.ts`, so inline types silently break the published package's type exports.
- A compound component (something with multiple cooperating pieces, like `Tabs`/`TabList`/`Tab`/`TabPanel`) doesn't share a `*Context.ts` file for its `provide`/`inject` contract, and instead duplicates state logic across pieces.

## 3. Theming discipline

Scan every `<style>` block in a changed `.vue` file for literal colors (`#fff`, `rgb(...)`, named colors), literal spacing (`16px`, `1rem` outside of a few genuinely one-off cases), or literal shadows. These should almost always be `var(--kora-*)` references into the token system instead. A hardcoded value means the component won't respond to a theme override or a `data-theme` switch — defeating the one thing this library promises consumers.

If a new value is needed that doesn't have a token yet, the right fix is usually adding it to `packages/shared/src/*.ts` (not inside `packages/vue-kora` — tokens live in the shared, unpublished package) and regenerating `packages/vue-kora/src/styles/tokens.css` (`npm run tokens:build` from the repo root), not inlining a one-off value in the component.

## 4. Public exports

Every new component (and every new named export of an existing component file, like a new compound-component piece) must be re-exported from `packages/vue-kora/src/index.ts`. A component that works perfectly in Storybook but isn't exported is invisible to actual consumers of the published package — this is an easy thing to forget and an easy thing to check: diff `src/index.ts` against the component folders present.

## 5. Test coverage

For each new or modified component, confirm the `.spec.ts` file has:
- At least one `axe(...)` / `toHaveNoViolations()` assertion per meaningfully distinct state (e.g. closed vs. open for Select/Modal, checked vs. indeterminate for Checkbox) — one single a11y check on the default render isn't enough if the component has state-dependent ARIA attributes, since axe can only catch what's actually rendered when it runs.
- Explicit keyboard-interaction tests for anything interactive (not just click tests) — dispatch the actual `KeyboardEvent`/`.trigger('keydown', { key: ... })` and assert on the resulting state or emitted event, matching the keyboard behaviors listed in section 1.
- Tests for the disabled state actually preventing interaction, if the component has one.

## 6. Project-specific test-environment pitfalls

These are easy to get wrong because they look like legitimate bugs in the component when they're actually artifacts of jsdom/Vitest — know the difference before flagging something as broken:

- **Teleported content isn't found by `wrapper.find()`.** If a spec for a `Modal`- or `Toast`-style component (anything using `<Teleport to="body">`) tries to assert on teleported markup via `wrapper.find(...)` and gets an empty wrapper, the fix is querying `document.body.querySelector(...)` directly (with `attachTo: document.body` on mount) — not restructuring the component to avoid Teleport.
- **`offsetParent`-based visibility checks are unreliable under jsdom**, which has no layout engine and always returns `null` for `offsetParent`. If focus-management code filters focusable elements by `offsetParent !== null`, it will silently find zero elements in tests even though it works fine in a real browser — this is a real bug to flag in implementation code, not a test to "fix" by mocking `offsetParent`.
- **`color-contrast` is intentionally disabled** in the shared axe config (`packages/vue-kora/tests/setup.ts`) because it needs `<canvas>`, which jsdom doesn't implement. Don't flag its absence from a Vitest failure, and don't suggest re-enabling it — actual contrast checking happens via Storybook's `@storybook/addon-a11y` in the browser instead. If a PR touches color tokens, point the author at Storybook's a11y panel rather than asking for a new Vitest assertion.

## 7. Storybook & visual regression

If a change is visually observable (new variant, changed spacing, new component), confirm `<Name>.stories.ts` was added or updated to cover the new state. If an *existing* story's rendered output changed on purpose, say so explicitly in the review and remind the author to run `npm run test:visual:update --workspace=vue-kora` to refresh the Playwright baseline screenshots before merging — otherwise CI's visual regression job will fail on an intentional change.

## 8. Static docs (packages/vue-kora/docs/)

A brand-new component needs a matching page at `packages/vue-kora/docs/components/<name>.md` (screenshot, props/emits/slots tables, usage examples, accessibility notes) and a row in `packages/vue-kora/docs/README.md`'s component table, not just a Storybook story — these are the static, no-server-required reference and are considered part of "done," not an optional extra. If a change alters a component's props, emits, slots, or keyboard behavior, check whether the corresponding doc page's tables and examples still match — a doc describing an old API is worse than no doc, since it actively misleads. If the change is visually significant, remind the author to run `npm run docs:screenshots --workspace=vue-kora` to refresh `docs/assets/<name>.png`.

## Output format

Report findings grouped by the section numbers above (accessibility issues first), each with the file and line, what's wrong, and why it matters in this codebase specifically (not generic advice). If a section has nothing to flag, say so briefly rather than omitting it — that confirms it was actually checked.
