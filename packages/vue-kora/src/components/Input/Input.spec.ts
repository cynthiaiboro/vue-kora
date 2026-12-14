import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Input from './Input.vue'

describe('Input', () => {
  it('associates label with input via for/id', () => {
    const wrapper = mount(Input, { props: { label: 'Email' } })
    const inputId = wrapper.find('input').attributes('id')
    expect(wrapper.find('label').attributes('for')).toBe(inputId)
    expect(wrapper.find('label').text()).toContain('Email')
  })

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(Input, { props: { label: 'Name', modelValue: '' } })
    await wrapper.find('input').setValue('Ada')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['Ada'])
  })

  it('wires error text via aria-describedby and aria-invalid', () => {
    const wrapper = mount(Input, { props: { label: 'Email', error: 'Invalid email address' } })
    const input = wrapper.find('input')
    const describedBy = input.attributes('aria-describedby')
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(wrapper.find(`#${describedBy}`).text()).toBe('Invalid email address')
  })

  it('wires help text via aria-describedby when there is no error', () => {
    const wrapper = mount(Input, { props: { label: 'Username', helpText: 'Letters and numbers only' } })
    const input = wrapper.find('input')
    const describedBy = input.attributes('aria-describedby')
    expect(wrapper.find(`#${describedBy}`).text()).toBe('Letters and numbers only')
  })

  it('has no accessibility violations', async () => {
    const wrapper = mount(Input, { attachTo: document.body, props: { label: 'Accessible field' } })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })

  it('has no accessibility violations with an error message', async () => {
    const wrapper = mount(Input, {
      attachTo: document.body,
      props: { label: 'Accessible field', error: 'Something went wrong' },
    })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })
})
