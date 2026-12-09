import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import Select from './Select.vue'

const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'date', label: 'Date', disabled: true },
  { value: 'elderberry', label: 'Elderberry' },
]

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  args: { label: 'Favorite fruit', options },
}

export default meta
type Story = StoryObj<typeof Select>

export const Default: Story = {
  render: (args) => ({
    components: { Select },
    setup() {
      const value = ref<string | null>(null)
      return { args, value }
    },
    template: '<Select v-bind="args" v-model="value" style="max-width: 280px;" />',
  }),
}

export const Preselected: Story = {
  render: (args) => ({
    components: { Select },
    setup() {
      const value = ref('banana')
      return { args, value }
    },
    template: '<Select v-bind="args" v-model="value" style="max-width: 280px;" />',
  }),
}

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => ({
    components: { Select },
    setup() {
      return { args }
    },
    template: '<Select v-bind="args" style="max-width: 280px;" />',
  }),
}
