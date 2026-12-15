import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Badge from './Badge.vue'

describe('Badge', () => {
  it('renders slot content', () => {
    const wrapper = mount(Badge, { slots: { default: 'New' } })
    expect(wrapper.text()).toBe('New')
  })

  it('defaults to the neutral variant', () => {
    const wrapper = mount(Badge, { slots: { default: 'Default' } })
    expect(wrapper.classes()).toContain('kora-badge--neutral')
  })

  it.each(['primary', 'success', 'warning', 'danger', 'neutral'] as const)(
    'applies the %s variant class',
    (variant) => {
      const wrapper = mount(Badge, { props: { variant }, slots: { default: 'Label' } })
      expect(wrapper.classes()).toContain(`kora-badge--${variant}`)
    },
  )

  it.each(['primary', 'success', 'warning', 'danger', 'neutral'] as const)(
    'has no accessibility violations for the %s variant',
    async (variant) => {
      const wrapper = mount(Badge, {
        attachTo: document.body,
        props: { variant },
        slots: { default: 'Accessible badge' },
      })
      const results = await axe(wrapper.element)
      expect(results).toHaveNoViolations()
      wrapper.unmount()
    },
  )
})
