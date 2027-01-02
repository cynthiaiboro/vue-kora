// One-off script: captures a cropped, docs-friendly screenshot of one representative
// story per component (element screenshot of #storybook-root, not the full viewport).
// Not part of the test suite — run manually after a visual change to refresh docs/assets.
import { chromium } from '@playwright/test'
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const PORT = 6100
const root = fileURLToPath(new URL('..', import.meta.url))
const assetsDir = fileURLToPath(new URL('../docs/assets', import.meta.url))
mkdirSync(assetsDir, { recursive: true })

const shots = [
  { id: 'components-button--primary', name: 'button' },
  { id: 'components-card--with-header-and-footer', name: 'card' },
  { id: 'components-input--with-error', name: 'input' },
  { id: 'components-checkbox--indeterminate', name: 'checkbox' },
  { id: 'components-radiogroup--with-disabled-option', name: 'radio-group' },
  { id: 'components-switch--checked', name: 'switch' },
  { id: 'components-tooltip--default', name: 'tooltip' },
  { id: 'components-tabs--horizontal', name: 'tabs' },
  { id: 'components-select--preselected', name: 'select' },
  { id: 'components-modal--default', name: 'modal' },
  { id: 'components-toast--default', name: 'toast' },
  { id: 'components-badge--all-variants', name: 'badge' },
  { id: 'components-avatar--initials-fallback', name: 'avatar' },
  { id: 'components-progress--determinate', name: 'progress' },
  { id: 'components-textarea--with-error', name: 'textarea' },
  { id: 'components-pagination--many-pages', name: 'pagination' },
]

const server = spawn('npx', ['http-server', 'storybook-static', '-p', String(PORT), '-s'], {
  cwd: root,
  stdio: 'ignore',
})

async function waitForServer() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/index.json`)
      if (res.ok) return
    } catch {
      // not up yet
    }
    await new Promise((resolve) => setTimeout(resolve, 250))
  }
  throw new Error('storybook-static server did not start in time')
}

await waitForServer()

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 900, height: 600 } })

for (const { id, name } of shots) {
  await page.goto(`http://127.0.0.1:${PORT}/iframe.html?id=${id}&viewMode=story`)
  await page.waitForSelector('#storybook-root', { state: 'attached' })
  await page.waitForTimeout(150)

  if (name === 'tooltip') {
    await page.hover('.kora-tooltip-wrapper')
    await page.waitForTimeout(300)
    await page.locator('#storybook-root').screenshot({ path: `${assetsDir}/${name}.png` })
  } else if (name === 'modal') {
    await page.click('button:has-text("Open modal")')
    await page.waitForSelector('[role="dialog"]', { state: 'visible' })
    await page.waitForTimeout(150)
    await page.screenshot({ path: `${assetsDir}/${name}.png` })
  } else if (name === 'toast') {
    await page.click('button:has-text("Show success toast")')
    await page.waitForSelector('.kora-toast', { state: 'visible' })
    await page.waitForTimeout(150)
    await page.screenshot({ path: `${assetsDir}/${name}.png` })
  } else if (name === 'select') {
    await page.click('[role="combobox"]')
    await page.waitForSelector('[role="listbox"]', { state: 'visible' })
    await page.waitForTimeout(150)
    await page.screenshot({ path: `${assetsDir}/${name}.png`, clip: { x: 0, y: 0, width: 400, height: 320 } })
  } else {
    await page.locator('#storybook-root').screenshot({ path: `${assetsDir}/${name}.png` })
  }
  console.log(`captured ${name}.png`)
}

await browser.close()
server.kill()
