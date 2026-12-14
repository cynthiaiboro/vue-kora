# Changelog

All notable changes to this project are documented in this file. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/); versioning follows [SemVer](https://semver.org/).

## [Unreleased]

## [0.1.0] - 2026-12-09

### Added

- Initial release: Button, Card, Input, Checkbox, Switch, Tooltip, Tabs (Tabs/TabList/Tab/TabPanel), Select, Modal, and Toast (`ToastContainer` + `useToast`).
- Token-based theming system (`src/tokens`) compiled to CSS custom properties, with light/dark support via `data-theme`.
- Shared composables: `useId`, `useFocusTrap`, `useClickOutside`, `useRovingIndex`, `useToast`.
- Vitest unit test suite with automated axe-core accessibility assertions for every component.
- Storybook documentation site with a light/dark theme toolbar and the accessibility addon.
- Playwright visual regression suite covering every story in both themes.
- Vite library build producing ESM, CJS, and `.d.ts` output.
