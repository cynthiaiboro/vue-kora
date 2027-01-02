import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import Pagination from './Pagination.vue'

const meta: Meta<typeof Pagination> = {
  title: 'Components/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  args: {
    modelValue: 1,
    totalPages: 10,
  },
}

export default meta
type Story = StoryObj<typeof Pagination>

export const Default: Story = {
  render: (args) => ({
    components: { Pagination },
    setup() {
      const page = ref(args.modelValue)
      return { args, page }
    },
    template: '<Pagination v-bind="args" v-model="page" />',
  }),
}

export const ManyPages: Story = {
  args: {
    modelValue: 10,
    totalPages: 50,
  },
  render: (args) => ({
    components: { Pagination },
    setup() {
      const page = ref(args.modelValue)
      return { args, page }
    },
    template: '<Pagination v-bind="args" v-model="page" />',
  }),
}

export const NearTheEnd: Story = {
  args: {
    modelValue: 48,
    totalPages: 50,
  },
}

export const Disabled: Story = {
  args: {
    modelValue: 3,
    totalPages: 10,
    disabled: true,
  },
}
