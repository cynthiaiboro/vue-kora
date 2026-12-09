import { configureAxe } from './axe'

// color-contrast relies on canvas rendering, which jsdom doesn't support —
// real contrast is covered by Storybook's addon-a11y + visual review instead.
export const axe = configureAxe({ rules: { 'color-contrast': { enabled: false } } })
