import type { Meta, StoryObj } from '@storybook/vue3'
import Breadcrumb from './Breadcrumb.vue'

const meta: Meta<typeof Breadcrumb> = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Settings', href: '/settings' },
      { label: 'Profile' },
    ],
  },
}

export default meta
type Story = StoryObj<typeof Breadcrumb>

export const Default: Story = {}

export const CustomSeparator: Story = {
  args: { separator: '\u203a' },
}

export const DeepPath: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Library', href: '/library' },
      { label: 'Components', href: '/library/components' },
      { label: 'Breadcrumb', href: '/library/components/breadcrumb' },
      { label: 'Props' },
    ],
  },
}

export const WithDisabledSegment: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Archived' },
      { label: 'Current', href: '/current' },
    ],
  },
}
