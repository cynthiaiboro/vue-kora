import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Textarea from './Textarea.vue'

describe('Textarea', () => {
  it('associates label with textarea via for/id', () => {
    const wrapper = mount(Textarea, { props: { label: 'Bio' } })
    const textareaId = wrapper.find('textarea').attributes('id')
    expect(wrapper.find('label').attributes('for')).toBe(textareaId)
    expect(wrapper.find('label').text()).toContain('Bio')
  })

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(Textarea, { props: { label: 'Notes', modelValue: '' } })
    await wrapper.find('textarea').setValue('Hello there')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['Hello there'])
  })

  it('applies the rows prop to the native textarea', () => {
    const wrapper = mount(Textarea, { props: { label: 'Notes', rows: 6 } })
    expect(wrapper.find('textarea').attributes('rows')).toBe('6')
  })

  it('defaults rows to 3', () => {
    const wrapper = mount(Textarea, { props: { label: 'Notes' } })
    expect(wrapper.find('textarea').attributes('rows')).toBe('3')
  })

  it('wires error text via aria-describedby and aria-invalid', () => {
    const wrapper = mount(Textarea, { props: { label: 'Bio', error: 'Bio is too long' } })
    const textarea = wrapper.find('textarea')
    const describedBy = textarea.attributes('aria-describedby')
    expect(textarea.attributes('aria-invalid')).toBe('true')
    expect(wrapper.find(`#${describedBy}`).text()).toBe('Bio is too long')
  })

  it('wires help text via aria-describedby when there is no error', () => {
    const wrapper = mount(Textarea, { props: { label: 'Bio', helpText: 'Max 280 characters' } })
    const textarea = wrapper.find('textarea')
    const describedBy = textarea.attributes('aria-describedby')
    expect(wrapper.find(`#${describedBy}`).text()).toBe('Max 280 characters')
  })

  it('disables the textarea when disabled is set', () => {
    const wrapper = mount(Textarea, { props: { label: 'Bio', disabled: true } })
    expect(wrapper.find('textarea').attributes('disabled')).toBeDefined()
  })

  it('has no accessibility violations', async () => {
    const wrapper = mount(Textarea, { attachTo: document.body, props: { label: 'Accessible field' } })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })

  it('has no accessibility violations with an error message', async () => {
    const wrapper = mount(Textarea, {
      attachTo: document.body,
      props: { label: 'Accessible field', error: 'Something went wrong' },
    })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })
})
