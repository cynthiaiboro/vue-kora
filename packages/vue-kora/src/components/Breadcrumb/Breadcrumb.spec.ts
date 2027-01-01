import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Breadcrumb from './Breadcrumb.vue'

const items = [
  { label: 'Home', href: '/' },
  { label: 'Settings', href: '/settings' },
  { label: 'Profile' },
]

describe('Breadcrumb', () => {
  it('renders a nav landmark labeled "breadcrumb"', () => {
    const wrapper = mount(Breadcrumb, { props: { items } })
    expect(wrapper.find('nav').attributes('aria-label')).toBe('breadcrumb')
  })

  it('renders a link for every item except the last', () => {
    const wrapper = mount(Breadcrumb, { props: { items } })
    const links = wrapper.findAll('a')
    expect(links).toHaveLength(2)
    expect(links[0]!.attributes('href')).toBe('/')
    expect(links[0]!.text()).toBe('Home')
    expect(links[1]!.attributes('href')).toBe('/settings')
  })

  it('marks the last item as the current page without linking it', () => {
    const wrapper = mount(Breadcrumb, { props: { items } })
    const current = wrapper.find('[aria-current="page"]')
    expect(current.element.tagName).toBe('SPAN')
    expect(current.text()).toBe('Profile')
  })

  it('renders the last item as non-interactive text even when it has an href', () => {
    const wrapper = mount(Breadcrumb, {
      props: {
        items: [
          { label: 'Home', href: '/' },
          { label: 'Current', href: '/current' },
        ],
      },
    })
    const current = wrapper.find('[aria-current="page"]')
    expect(current.element.tagName).toBe('SPAN')
    expect(wrapper.findAll('a')).toHaveLength(1)
  })

  it('renders a non-linked middle item as plain text without aria-current', () => {
    const wrapper = mount(Breadcrumb, {
      props: {
        items: [
          { label: 'Home', href: '/' },
          { label: 'Archived' },
          { label: 'Current', href: '/current' },
        ],
      },
    })
    const disabled = wrapper.findAll('.kora-breadcrumb__current').find((span) => span.text() === 'Archived')
    expect(disabled?.attributes('aria-current')).toBeUndefined()
  })

  it('renders a hidden separator between items but not after the last', () => {
    const wrapper = mount(Breadcrumb, { props: { items } })
    expect(wrapper.findAll('.kora-breadcrumb__separator')).toHaveLength(2)
  })

  it('supports a custom separator', () => {
    const wrapper = mount(Breadcrumb, { props: { items, separator: '>' } })
    expect(wrapper.find('.kora-breadcrumb__separator').text()).toBe('>')
  })

  it('has no accessibility violations', async () => {
    const wrapper = mount(Breadcrumb, { attachTo: document.body, props: { items } })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })
})
