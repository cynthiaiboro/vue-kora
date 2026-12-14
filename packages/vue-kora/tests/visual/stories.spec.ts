import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { test, expect } from '@playwright/test'

interface StoryEntry {
  id: string
  type: string
  title: string
  name: string
}

const indexPath = fileURLToPath(new URL('../../storybook-static/index.json', import.meta.url))
const THEMES = ['light', 'dark'] as const

if (!existsSync(indexPath)) {
  test('storybook-static must be built before running visual tests', () => {
    throw new Error('Run `npm run build-storybook` before `npm run test:visual`.')
  })
} else {
  const index = JSON.parse(readFileSync(indexPath, 'utf-8'))
  const entries = Object.values(index.entries ?? index.stories ?? {}) as StoryEntry[]
  const stories = entries.filter((entry) => entry.type === 'story')

  for (const story of stories) {
    for (const theme of THEMES) {
      test(`${story.title} / ${story.name} [${theme}]`, async ({ page }) => {
        await page.goto(`/iframe.html?id=${story.id}&viewMode=story&globals=theme:${theme}`)
        await page.waitForSelector('#storybook-root', { state: 'attached' })
        await page.waitForTimeout(100)
        await expect(page).toHaveScreenshot(`${story.id}-${theme}.png`, { fullPage: true })
      })
    }
  }
}
