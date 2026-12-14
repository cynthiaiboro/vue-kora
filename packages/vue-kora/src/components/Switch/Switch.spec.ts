import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Switch from './Switch.vue'

describe('Switch', () => {
  it('has role=switch and aria-checked reflecting modelValue', () => {
    const wrapper = mount(Switch, { props: { modelValue: true, label: 'Notifications' } })
    const btn = wrapper.find('[role="switch"]')
    expect(btn.attributes('aria-checked')).toBe('true')
  })

  it('emits update:modelValue on click', async () => {
    const wrapper = mount(Switch, { props: { modelValue: false, label: 'Notifications' } })
    await wrapper.find('[role="switch"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true])
  })

  it('does not emit when disabled', async () => {
    const wrapper = mount(Switch, { props: { disabled: true, label: 'Disabled' } })
    await wrapper.find('[role="switch"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('toggling the label also toggles the switch', async () => {
    const wrapper = mount(Switch, { props: { modelValue: false, label: 'Notifications' } })
    await wrapper.find('label').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true])
  })

  it('has no accessibility violations', async () => {
    const wrapper = mount(Switch, { attachTo: document.body, props: { label: 'Accessible switch' } })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })
})
