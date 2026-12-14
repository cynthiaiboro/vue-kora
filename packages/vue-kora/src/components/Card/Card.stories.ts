import type { Meta, StoryObj } from '@storybook/vue3'
import Card from './Card.vue'
import Button from '../Button/Button.vue'

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    elevation: { control: 'select', options: ['flat', 'sm', 'md', 'lg'] },
  },
  args: { elevation: 'sm' },
}

export default meta
type Story = StoryObj<typeof Card>

export const Basic: Story = {
  render: (args) => ({
    components: { Card },
    setup() {
      return { args }
    },
    template: '<Card v-bind="args" style="max-width: 320px;">Simple card content.</Card>',
  }),
}

export const WithHeaderAndFooter: Story = {
  render: (args) => ({
    components: { Card, Button },
    setup() {
      return { args }
    },
    template: `
      <Card v-bind="args" style="max-width: 320px;">
        <template #header>Card title</template>
        This is the card body content describing something useful.
        <template #footer>
          <Button size="sm">Action</Button>
        </template>
      </Card>
    `,
  }),
}
