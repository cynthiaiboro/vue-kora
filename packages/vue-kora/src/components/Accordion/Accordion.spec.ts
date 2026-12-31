import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Accordion from './Accordion.vue'
import AccordionItem from './AccordionItem.vue'

const Harness = {
  components: { Accordion, AccordionItem },
  props: {
    modelValue: { type: [String, Array], default: undefined },
    type: { type: String, default: 'single' },
    collapsible: { type: Boolean, default: true },
  },
  emits: ['update:modelValue'],
  template: `
    <Accordion
      :modelValue="modelValue"
      :type="type"
      :collapsible="collapsible"
      @update:modelValue="$emit('update:modelValue', $event)"
    >
      <AccordionItem value="a" header="Section A">Content A</AccordionItem>
      <AccordionItem value="b" header="Section B">Content B</AccordionItem>
      <AccordionItem value="c" header="Section C" disabled>Content C</AccordionItem>
    </Accordion>
  `,
}

describe('Accordion', () => {
  it('renders one trigger button per item, each in its own heading', () => {
    const wrapper = mount(Harness, { props: { modelValue: 'a' } })
    expect(wrapper.findAll('h3 > button')).toHaveLength(3)
  })

  it('expands only the item matching modelValue', () => {
    const wrapper = mount(Harness, { props: { modelValue: 'a' } })
    const buttons = wrapper.findAll('button')
    expect(buttons[0].attributes('aria-expanded')).toBe('true')
    expect(buttons[1].attributes('aria-expanded')).toBe('false')
  })

  it('hides the panel content of closed items', () => {
    const wrapper = mount(Harness, { props: { modelValue: 'a' } })
    const panels = wrapper.findAll('.kora-accordion-item__panel')
    expect((panels[0].element as HTMLElement).style.display).not.toBe('none')
    expect((panels[1].element as HTMLElement).style.display).toBe('none')
  })

  it('emits update:modelValue with the clicked item value', async () => {
    const wrapper = mount(Harness, { props: { modelValue: 'a' } })
    await wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b'])
  })

  it('collapses the open item on click when collapsible', async () => {
    const wrapper = mount(Harness, { props: { modelValue: 'a', collapsible: true } })
    await wrapper.findAll('button')[0].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([undefined])
  })

  it('does not collapse the open item on click when not collapsible', async () => {
    const wrapper = mount(Harness, { props: { modelValue: 'a', collapsible: false } })
    await wrapper.findAll('button')[0].trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('does not toggle a disabled item', async () => {
    const wrapper = mount(Harness, { props: { modelValue: 'a' } })
    await wrapper.findAll('button')[2].trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('allows multiple open items when type is multiple', async () => {
    const wrapper = mount(Harness, { props: { modelValue: ['a'], type: 'multiple' } })
    await wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['a', 'b']])
  })

  it('removes just the toggled value when closing in multiple mode', async () => {
    const wrapper = mount(Harness, { props: { modelValue: ['a', 'b'], type: 'multiple' } })
    await wrapper.findAll('button')[0].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['b']])
  })

  it('moves focus between triggers with ArrowDown/ArrowUp, skipping the disabled item', async () => {
    const wrapper = mount(Harness, { props: { modelValue: 'a' }, attachTo: document.body })
    const buttons = wrapper.findAll('button')
    buttons[0].element.focus()
    await wrapper.find('.kora-accordion').trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(buttons[1].element)

    await wrapper.find('.kora-accordion').trigger('keydown', { key: 'ArrowDown' })
    expect(document.activeElement).toBe(buttons[0].element)
    wrapper.unmount()
  })

  it('Home/End move focus to the first/last enabled trigger', async () => {
    const wrapper = mount(Harness, { props: { modelValue: 'a' }, attachTo: document.body })
    const buttons = wrapper.findAll('button')
    buttons[1].element.focus()
    await wrapper.find('.kora-accordion').trigger('keydown', { key: 'Home' })
    expect(document.activeElement).toBe(buttons[0].element)

    await wrapper.find('.kora-accordion').trigger('keydown', { key: 'End' })
    expect(document.activeElement).toBe(buttons[1].element)
    wrapper.unmount()
  })

  it('has no accessibility violations', async () => {
    const wrapper = mount(Harness, { attachTo: document.body, props: { modelValue: 'a' } })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })
})
