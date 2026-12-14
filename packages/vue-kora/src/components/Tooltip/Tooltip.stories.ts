import type { Meta, StoryObj } from '@storybook/vue3'
import Tooltip from './Tooltip.vue'
import Button from '../Button/Button.vue'

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  argTypes: {
    placement: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
  },
  args: { text: 'Helpful information', placement: 'top' },
}

export default meta
type Story = StoryObj<typeof Tooltip>

export const Default: Story = {
  render: (args) => ({
    components: { Tooltip, Button },
    setup() {
      return { args }
    },
    template: `
      <div style="padding: 4rem;">
        <Tooltip v-bind="args">
          <template #default="{ describedby }">
            <Button :aria-describedby="describedby">Hover or focus me</Button>
          </template>
        </Tooltip>
      </div>
    `,
  }),
}

export const Placements: Story = {
  render: () => ({
    components: { Tooltip, Button },
    template: `
      <div style="display:flex; gap: 4rem; padding: 4rem;">
        <Tooltip text="Top tip" placement="top">
          <template #default="{ describedby }"><Button :aria-describedby="describedby">Top</Button></template>
        </Tooltip>
        <Tooltip text="Bottom tip" placement="bottom">
          <template #default="{ describedby }"><Button :aria-describedby="describedby">Bottom</Button></template>
        </Tooltip>
        <Tooltip text="Left tip" placement="left">
          <template #default="{ describedby }"><Button :aria-describedby="describedby">Left</Button></template>
        </Tooltip>
        <Tooltip text="Right tip" placement="right">
          <template #default="{ describedby }"><Button :aria-describedby="describedby">Right</Button></template>
        </Tooltip>
      </div>
    `,
  }),
}
