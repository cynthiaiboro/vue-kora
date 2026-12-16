import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Avatar from './Avatar.vue'

describe('Avatar', () => {
  it('renders an image when src is given', () => {
    const wrapper = mount(Avatar, { props: { src: '/ada.png', name: 'Ada Lovelace' } })
    const img = wrapper.find('img')
    expect(img.exists()).toBe(true)
    expect(img.attributes('alt')).toBe('Ada Lovelace')
  })

  it('renders initials fallback when no src is given', () => {
    const wrapper = mount(Avatar, { props: { name: 'Ada Lovelace' } })
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.text()).toBe('AL')
    expect(wrapper.find('[role="img"]').attributes('aria-label')).toBe('Ada Lovelace')
  })

  it('derives single-word initials from the first two characters', () => {
    const wrapper = mount(Avatar, { props: { name: 'Madonna' } })
    expect(wrapper.text()).toBe('MA')
  })

  it('falls back to initials after the image fails to load', async () => {
    const wrapper = mount(Avatar, { props: { src: '/broken.png', name: 'Ada Lovelace' } })
    await wrapper.find('img').trigger('error')
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.text()).toBe('AL')
  })

  it.each(['sm', 'md', 'lg'] as const)('applies the %s size class', (size) => {
    const wrapper = mount(Avatar, { props: { name: 'Ada Lovelace', size } })
    expect(wrapper.classes()).toContain(`kora-avatar--${size}`)
  })

  it('has no accessibility violations with an image', async () => {
    const wrapper = mount(Avatar, {
      attachTo: document.body,
      props: { src: '/ada.png', name: 'Ada Lovelace' },
    })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })

  it('has no accessibility violations with the initials fallback', async () => {
    const wrapper = mount(Avatar, {
      attachTo: document.body,
      props: { name: 'Ada Lovelace' },
    })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })
})
