import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import Accordion from './Accordion.vue'
import AccordionItem from './AccordionItem.vue'

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Accordion>

export const Single: Story = {
  render: () => ({
    components: { Accordion, AccordionItem },
    setup() {
      const open = ref('shipping')
      return { open }
    },
    template: `
      <Accordion v-model="open">
        <AccordionItem value="shipping" header="What are the shipping options?">
          Standard shipping takes 3-5 business days. Express shipping arrives next business day.
        </AccordionItem>
        <AccordionItem value="returns" header="What is the return policy?">
          Items can be returned within 30 days of delivery for a full refund.
        </AccordionItem>
        <AccordionItem value="warranty" header="Is there a warranty?">
          Every product ships with a 1-year limited warranty against manufacturing defects.
        </AccordionItem>
      </Accordion>
    `,
  }),
}

export const Multiple: Story = {
  render: () => ({
    components: { Accordion, AccordionItem },
    setup() {
      const open = ref(['shipping', 'returns'])
      return { open }
    },
    template: `
      <Accordion v-model="open" type="multiple">
        <AccordionItem value="shipping" header="What are the shipping options?">
          Standard shipping takes 3-5 business days. Express shipping arrives next business day.
        </AccordionItem>
        <AccordionItem value="returns" header="What is the return policy?">
          Items can be returned within 30 days of delivery for a full refund.
        </AccordionItem>
        <AccordionItem value="warranty" header="Is there a warranty?">
          Every product ships with a 1-year limited warranty against manufacturing defects.
        </AccordionItem>
      </Accordion>
    `,
  }),
}

export const WithDisabledItem: Story = {
  render: () => ({
    components: { Accordion, AccordionItem },
    setup() {
      const open = ref('shipping')
      return { open }
    },
    template: `
      <Accordion v-model="open">
        <AccordionItem value="shipping" header="What are the shipping options?">
          Standard shipping takes 3-5 business days. Express shipping arrives next business day.
        </AccordionItem>
        <AccordionItem value="returns" header="What is the return policy?" disabled>
          Items can be returned within 30 days of delivery for a full refund.
        </AccordionItem>
        <AccordionItem value="warranty" header="Is there a warranty?">
          Every product ships with a 1-year limited warranty against manufacturing defects.
        </AccordionItem>
      </Accordion>
    `,
  }),
}

export const NotCollapsible: Story = {
  render: () => ({
    components: { Accordion, AccordionItem },
    setup() {
      const open = ref('shipping')
      return { open }
    },
    template: `
      <Accordion v-model="open" :collapsible="false">
        <AccordionItem value="shipping" header="What are the shipping options?">
          Standard shipping takes 3-5 business days. Express shipping arrives next business day.
        </AccordionItem>
        <AccordionItem value="returns" header="What is the return policy?">
          Items can be returned within 30 days of delivery for a full refund.
        </AccordionItem>
      </Accordion>
    `,
  }),
}
