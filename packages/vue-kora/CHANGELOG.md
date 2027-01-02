# Changelog

All notable changes to this project are documented in this file. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/); versioning follows [SemVer](https://semver.org/).

## [Unreleased]

### Added

- `Pagination` (v1.2): page-number controls (`nav aria-label="pagination"`) with previous/next buttons, `aria-current="page"` on the active page, and distant pages collapsed into a non-interactive ellipsis.

### Changed

- Added depth, shadow, and hover/press micro-interactions to `Card`, `Input`, and `Switch`.
- Added depth and hover micro-interactions to `Tooltip` and `Tabs`.
- Added depth and entrance micro-interactions to `Select`, `Modal`, and `Toast`.

### Fixed

- Component animations and transitions now respect a user's `prefers-reduced-motion` setting.

## [1.1.0] - 2026-12-21

### Added

- `RadioGroup` + `Radio`: a compound component for choosing exactly one option from a visible set, using native `<input type="radio">` elements under roving-tabindex arrow-key navigation.
- `Badge`: a small pill-shaped label for status, category, or count, with `primary`/`success`/`warning`/`danger`/`neutral` variants.
- `Avatar`: a circular image representing a person, with an initials fallback when no `src` is given or the image fails to load, in `sm`/`md`/`lg` sizes.
- `Progress`: a determinate or indeterminate progress bar (`role="progressbar"`).
- `Textarea`: a labeled multi-line text field with the same help text, error messaging, and `aria-describedby`/`aria-invalid` behavior as `Input`.
- Custom Storybook `manager.ts` branding theme for the deployed documentation site.

### Changed

- Added depth, shadow, and hover/press micro-interactions to `Button` and `Checkbox`.

## [0.1.0] - 2026-12-09

### Added

- Initial release: Button, Card, Input, Checkbox, Switch, Tooltip, Tabs (Tabs/TabList/Tab/TabPanel), Select, Modal, and Toast (`ToastContainer` + `useToast`).
- Token-based theming system (`src/tokens`) compiled to CSS custom properties, with light/dark support via `data-theme`.
- Shared composables: `useId`, `useFocusTrap`, `useClickOutside`, `useRovingIndex`, `useToast`.
- Vitest unit test suite with automated axe-core accessibility assertions for every component.
- Storybook documentation site with a light/dark theme toolbar and the accessibility addon.
- Playwright visual regression suite covering every story in both themes.
- Vite library build producing ESM, CJS, and `.d.ts` output.
