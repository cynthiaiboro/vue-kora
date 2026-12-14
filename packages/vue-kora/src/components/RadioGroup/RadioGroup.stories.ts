import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import RadioGroup from './RadioGroup.vue'
import Radio from './Radio.vue'

const meta: Meta<typeof RadioGroup> = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof RadioGroup>

export const Vertical: Story = {
  render: () => ({
    components: { RadioGroup, Radio },
    setup() {
      const plan = ref('pro')
      return { plan }
    },
    template: `
      <RadioGroup v-model="plan" label="Plan">
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
        <Radio value="enterprise" label="Enterprise" />
      </RadioGroup>
    `,
  }),
}

export const Horizontal: Story = {
  render: () => ({
    components: { RadioGroup, Radio },
    setup() {
      const size = ref('md')
      return { size }
    },
    template: `
      <RadioGroup v-model="size" label="Size" orientation="horizontal">
        <Radio value="sm" label="Small" />
        <Radio value="md" label="Medium" />
        <Radio value="lg" label="Large" />
      </RadioGroup>
    `,
  }),
}

export const WithDisabledOption: Story = {
  render: () => ({
    components: { RadioGroup, Radio },
    setup() {
      const plan = ref('free')
      return { plan }
    },
    template: `
      <RadioGroup v-model="plan" label="Plan">
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
        <Radio value="enterprise" label="Enterprise" disabled />
      </RadioGroup>
    `,
  }),
}

export const Disabled: Story = {
  render: () => ({
    components: { RadioGroup, Radio },
    setup() {
      const plan = ref('pro')
      return { plan }
    },
    template: `
      <RadioGroup v-model="plan" label="Plan" disabled>
        <Radio value="free" label="Free" />
        <Radio value="pro" label="Pro" />
        <Radio value="enterprise" label="Enterprise" />
      </RadioGroup>
    `,
  }),
}
