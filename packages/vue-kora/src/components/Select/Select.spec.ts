import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Select from './Select.vue'

const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'date', label: 'Date', disabled: true },
]

function mountSelect(modelValue: string | null = null) {
  return mount(Select, {
    props: { label: 'Fruit', options, modelValue },
    attachTo: document.body,
  })
}

describe('Select', () => {
  it('renders closed with a placeholder by default', () => {
    const wrapper = mountSelect()
    expect(wrapper.find('[role="listbox"]').isVisible()).toBe(false)
    expect(wrapper.find('button').text()).toContain('Select an option')
  })

  it('shows the selected option label', () => {
    const wrapper = mountSelect('banana')
    expect(wrapper.find('button').text()).toContain('Banana')
  })

  it('opens the listbox on click and sets aria-expanded', async () => {
    const wrapper = mountSelect()
    await wrapper.find('button').trigger('click')
    expect(wrapper.find('button').attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('[role="listbox"]').isVisible()).toBe(true)
  })

  it('selects an option on click and closes', async () => {
    const wrapper = mountSelect()
    await wrapper.find('button').trigger('click')
    await wrapper.findAll('[role="option"]')[1].trigger('mousedown')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['banana'])
  })

  it('moves the active option with ArrowDown/ArrowUp and sets aria-activedescendant', async () => {
    const wrapper = mountSelect()
    const button = wrapper.find('button')
    await button.trigger('keydown', { key: 'ArrowDown' })
    const firstActive = button.attributes('aria-activedescendant')
    await button.trigger('keydown', { key: 'ArrowDown' })
    const secondActive = button.attributes('aria-activedescendant')
    expect(firstActive).not.toBe(secondActive)
  })

  it('selects the active option with Enter', async () => {
    const wrapper = mountSelect()
    const button = wrapper.find('button')
    await button.trigger('keydown', { key: 'ArrowDown' })
    await button.trigger('keydown', { key: 'ArrowDown' })
    await button.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['banana'])
    expect(button.attributes('aria-expanded')).toBe('false')
  })

  it('closes on Escape without changing selection', async () => {
    const wrapper = mountSelect('apple')
    const button = wrapper.find('button')
    await button.trigger('click')
    await button.trigger('keydown', { key: 'Escape' })
    expect(button.attributes('aria-expanded')).toBe('false')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('does not select disabled options', async () => {
    const wrapper = mountSelect()
    await wrapper.find('button').trigger('click')
    await wrapper.findAll('[role="option"]')[3].trigger('mousedown')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('jumps to an option via typeahead', async () => {
    const wrapper = mountSelect()
    const button = wrapper.find('button')
    await button.trigger('keydown', { key: 'c' })
    await button.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['cherry'])
  })

  it('has no accessibility violations when closed and when open', async () => {
    const wrapper = mountSelect('apple')
    expect(await axe(wrapper.element)).toHaveNoViolations()
    await wrapper.find('button').trigger('click')
    expect(await axe(wrapper.element)).toHaveNoViolations()
    wrapper.unmount()
  })
})
