import { run, type RunOptions, type AxeResults } from 'axe-core'
import { expect } from 'vitest'

export function configureAxe(options: RunOptions = {}) {
  return (target: Element | Document): Promise<AxeResults> => run(target, options)
}

expect.extend({
  toHaveNoViolations(results: AxeResults) {
    const violations = results.violations ?? []
    const pass = violations.length === 0
    const message = violations
      .map((v) => `- [${v.id}] ${v.help} (${v.nodes.length} node(s)): ${v.helpUrl}`)
      .join('\n')
    return {
      pass,
      message: () =>
        pass
          ? 'expected accessibility violations but found none'
          : `found ${violations.length} accessibility violation(s):\n${message}`,
    }
  },
})

declare module 'vitest' {
  interface Assertion<T = unknown> {
    toHaveNoViolations(): T
  }
}
