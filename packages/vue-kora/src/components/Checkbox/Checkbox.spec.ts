import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Checkbox from './Checkbox.vue'

describe('Checkbox', () => {
  it('renders label text', () => {
    const wrapper = mount(Checkbox, { props: { label: 'Accept terms' } })
    expect(wrapper.text()).toBe('Accept terms')
  })

  it('emits update:modelValue on toggle', async () => {
    const wrapper = mount(Checkbox, { props: { modelValue: false, label: 'Opt in' } })
    await wrapper.find('input').setValue(true)
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true])
  })

  it('reflects indeterminate as aria-checked=mixed', () => {
    const wrapper = mount(Checkbox, { props: { indeterminate: true, label: 'Select all' } })
    expect(wrapper.find('input').attributes('aria-checked')).toBe('mixed')
  })

  it('does not toggle when disabled', async () => {
    const wrapper = mount(Checkbox, { props: { disabled: true, label: 'Disabled' } })
    expect(wrapper.find('input').attributes('disabled')).toBeDefined()
  })

  it('associates label with input via id/for', () => {
    const wrapper = mount(Checkbox, { props: { label: 'Linked' } })
    const inputId = wrapper.find('input').attributes('id')
    expect(wrapper.find('label').attributes('for')).toBe(inputId)
  })

  it('has no accessibility violations', async () => {
    const wrapper = mount(Checkbox, { attachTo: document.body, props: { label: 'Accessible checkbox' } })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })
})
