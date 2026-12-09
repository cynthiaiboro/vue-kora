import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import Input from './Input.vue'

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  args: { label: 'Email address', placeholder: 'you@example.com' },
}

export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {
  render: (args) => ({
    components: { Input },
    setup() {
      const value = ref('')
      return { args, value }
    },
    template: '<Input v-bind="args" v-model="value" style="max-width: 320px;" />',
  }),
}

export const WithHelpText: Story = {
  args: { helpText: "We'll never share your email." },
  render: (args) => ({
    components: { Input },
    setup() {
      return { args }
    },
    template: '<Input v-bind="args" style="max-width: 320px;" />',
  }),
}

export const WithError: Story = {
  args: { error: 'Please enter a valid email address.', modelValue: 'not-an-email' },
  render: (args) => ({
    components: { Input },
    setup() {
      return { args }
    },
    template: '<Input v-bind="args" style="max-width: 320px;" />',
  }),
}

export const Disabled: Story = {
  args: { disabled: true, modelValue: 'disabled@example.com' },
  render: (args) => ({
    components: { Input },
    setup() {
      return { args }
    },
    template: '<Input v-bind="args" style="max-width: 320px;" />',
  }),
}
