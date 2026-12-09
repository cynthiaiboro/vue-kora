import type { Meta, StoryObj } from '@storybook/vue3'
import ToastContainer from './ToastContainer.vue'
import { useToast } from '../../composables/useToast'
import Button from '../Button/Button.vue'

const meta: Meta<typeof ToastContainer> = {
  title: 'Components/Toast',
  component: ToastContainer,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ToastContainer>

export const Default: Story = {
  render: () => ({
    components: { ToastContainer, Button },
    setup() {
      const { toast } = useToast()
      return {
        fireInfo: () => toast('Here is some information.'),
        fireSuccess: () => toast('Changes saved successfully.', { variant: 'success' }),
        fireWarning: () => toast('Your session will expire soon.', { variant: 'warning' }),
        fireDanger: () => toast('Something went wrong.', { variant: 'danger', duration: 0 }),
      }
    },
    template: `
      <div style="display:flex; gap: 1rem; flex-wrap: wrap;">
        <Button @click="fireInfo">Show info toast</Button>
        <Button variant="secondary" @click="fireSuccess">Show success toast</Button>
        <Button variant="secondary" @click="fireWarning">Show warning toast</Button>
        <Button variant="danger" @click="fireDanger">Show persistent error toast</Button>
        <ToastContainer />
      </div>
    `,
  }),
}
