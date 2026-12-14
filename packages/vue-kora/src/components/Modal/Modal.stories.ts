import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import Modal from './Modal.vue'
import Button from '../Button/Button.vue'

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  args: { title: 'Delete item' },
}

export default meta
type Story = StoryObj<typeof Modal>

export const Default: Story = {
  render: (args) => ({
    components: { Modal, Button },
    setup() {
      const open = ref(false)
      return { args, open }
    },
    template: `
      <div>
        <Button @click="open = true">Open modal</Button>
        <Modal v-bind="args" v-model="open">
          This action cannot be undone. Are you sure you want to delete this item?
          <template #footer>
            <Button variant="ghost" @click="open = false">Cancel</Button>
            <Button variant="danger" @click="open = false">Delete</Button>
          </template>
        </Modal>
      </div>
    `,
  }),
}
