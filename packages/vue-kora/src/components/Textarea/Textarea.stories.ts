import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import Textarea from './Textarea.vue'

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: { label: 'Message', placeholder: 'Write something…' },
}

export default meta
type Story = StoryObj<typeof Textarea>

export const Default: Story = {
  render: (args) => ({
    components: { Textarea },
    setup() {
      const value = ref('')
      return { args, value }
    },
    template: '<Textarea v-bind="args" v-model="value" style="max-width: 320px;" />',
  }),
}

export const WithHelpText: Story = {
  args: { helpText: 'Up to 500 characters.' },
  render: (args) => ({
    components: { Textarea },
    setup() {
      return { args }
    },
    template: '<Textarea v-bind="args" style="max-width: 320px;" />',
  }),
}

export const WithError: Story = {
  args: { error: 'Message is required.', modelValue: '' },
  render: (args) => ({
    components: { Textarea },
    setup() {
      return { args }
    },
    template: '<Textarea v-bind="args" style="max-width: 320px;" />',
  }),
}

export const Disabled: Story = {
  args: { disabled: true, modelValue: 'This field is disabled.' },
  render: (args) => ({
    components: { Textarea },
    setup() {
      return { args }
    },
    template: '<Textarea v-bind="args" style="max-width: 320px;" />',
  }),
}

export const CustomRows: Story = {
  args: { rows: 8, label: 'Long-form notes' },
  render: (args) => ({
    components: { Textarea },
    setup() {
      return { args }
    },
    template: '<Textarea v-bind="args" style="max-width: 320px;" />',
  }),
}
