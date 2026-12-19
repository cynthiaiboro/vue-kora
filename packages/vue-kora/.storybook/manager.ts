import { addons } from '@storybook/manager-api'
import { create } from '@storybook/theming'

const koraTheme = create({
  base: 'light',
  brandTitle: 'Vue Kora',
  brandUrl: 'https://vue-kora.vercel.app',
  brandTarget: '_self',

  colorPrimary: '#5f22ec',
  colorSecondary: '#5f22ec',

  appBg: '#f7f6fb',
  appContentBg: '#ffffff',
  appBorderColor: '#e3ddf7',
  appBorderRadius: 8,

  textColor: '#1b1530',
  textInverseColor: '#ffffff',

  barTextColor: '#6f6690',
  barSelectedColor: '#5f22ec',
  barHoverColor: '#4e18c4',
  barBg: '#ffffff',

  inputBg: '#ffffff',
  inputBorder: '#d9d2f0',
  inputTextColor: '#1b1530',
  inputBorderRadius: 6,
})

addons.setConfig({
  theme: koraTheme,
})
