import type { Meta, StoryObj } from '@storybook/vue3'
import Progress from './Progress.vue'

const meta: Meta<typeof Progress> = {
  title: 'Components/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { value: 50, max: 100, indeterminate: false },
  argTypes: {
    value: { control: 'number' },
    max: { control: 'number' },
    indeterminate: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Progress>

export const Determinate: Story = {
  args: { value: 50, max: 100, label: 'Upload progress' },
}

export const Empty: Story = {
  args: { value: 0, max: 100, label: 'Upload progress' },
}

export const Complete: Story = {
  args: { value: 100, max: 100, label: 'Upload progress' },
}

export const Indeterminate: Story = {
  args: { indeterminate: true, label: 'Loading' },
}
