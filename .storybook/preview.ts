import type { Preview } from '@storybook/vue3'
import { watchEffect } from 'vue'
import '../src/styles/index.css'

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    backgrounds: { disable: true },
    a11y: {
      config: {
        rules: [{ id: 'color-contrast', enabled: true }],
      },
    },
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (story, context) => {
      watchEffect(() => {
        document.documentElement.setAttribute('data-theme', context.globals.theme ?? 'light')
      })
      return {
        components: { story },
        template: '<div class="kora-reset" style="padding: 1.5rem;"><story /></div>',
      }
    },
  ],
}

export default preview
