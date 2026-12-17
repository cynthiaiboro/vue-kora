import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Progress from './Progress.vue'

describe('Progress', () => {
  it('renders role="progressbar" with aria-valuenow/min/max for a determinate value', () => {
    const wrapper = mount(Progress, { props: { value: 30, max: 100 } })
    const el = wrapper.element
    expect(el.getAttribute('role')).toBe('progressbar')
    expect(el.getAttribute('aria-valuenow')).toBe('30')
    expect(el.getAttribute('aria-valuemin')).toBe('0')
    expect(el.getAttribute('aria-valuemax')).toBe('100')
  })

  it('defaults value to 0 and max to 100', () => {
    const wrapper = mount(Progress)
    expect(wrapper.element.getAttribute('aria-valuenow')).toBe('0')
    expect(wrapper.element.getAttribute('aria-valuemax')).toBe('100')
  })

  it('clamps the visual width to [0, 100] percent', () => {
    const over = mount(Progress, { props: { value: 150, max: 100 } })
    expect((over.find('.kora-progress__bar').element as HTMLElement).style.width).toBe('100%')

    const under = mount(Progress, { props: { value: -10, max: 100 } })
    expect((under.find('.kora-progress__bar').element as HTMLElement).style.width).toBe('0%')
  })

  it('computes width from value/max for non-100 max values', () => {
    const wrapper = mount(Progress, { props: { value: 5, max: 10 } })
    expect((wrapper.find('.kora-progress__bar').element as HTMLElement).style.width).toBe('50%')
  })

  it('omits aria-valuenow/min/max when indeterminate', () => {
    const wrapper = mount(Progress, { props: { indeterminate: true, value: 30, max: 100 } })
    const el = wrapper.element
    expect(el.hasAttribute('aria-valuenow')).toBe(false)
    expect(el.hasAttribute('aria-valuemin')).toBe(false)
    expect(el.hasAttribute('aria-valuemax')).toBe(false)
    expect(wrapper.classes()).toContain('kora-progress--indeterminate')
  })

  it('exposes the label via aria-label', () => {
    const wrapper = mount(Progress, { props: { value: 30, max: 100, label: 'Upload progress' } })
    expect(wrapper.element.getAttribute('aria-label')).toBe('Upload progress')
  })

  it('has no accessibility violations when determinate', async () => {
    const wrapper = mount(Progress, {
      attachTo: document.body,
      props: { value: 40, max: 100, label: 'Upload progress' },
    })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })

  it('has no accessibility violations when indeterminate', async () => {
    const wrapper = mount(Progress, {
      attachTo: document.body,
      props: { indeterminate: true, label: 'Loading' },
    })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })
})
