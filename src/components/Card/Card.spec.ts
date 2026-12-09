import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Card from './Card.vue'

describe('Card', () => {
  it('renders default slot content', () => {
    const wrapper = mount(Card, { slots: { default: 'Body content' } })
    expect(wrapper.text()).toContain('Body content')
  })

  it('renders header and footer slots when provided', () => {
    const wrapper = mount(Card, {
      slots: { header: 'Header', default: 'Body', footer: 'Footer' },
    })
    expect(wrapper.find('.kora-card__header').text()).toBe('Header')
    expect(wrapper.find('.kora-card__footer').text()).toBe('Footer')
  })

  it('omits header/footer wrappers when slots are absent', () => {
    const wrapper = mount(Card, { slots: { default: 'Body' } })
    expect(wrapper.find('.kora-card__header').exists()).toBe(false)
    expect(wrapper.find('.kora-card__footer').exists()).toBe(false)
  })

  it('applies elevation class', () => {
    const wrapper = mount(Card, { props: { elevation: 'lg' } })
    expect(wrapper.classes()).toContain('kora-card--lg')
  })

  it('has no accessibility violations', async () => {
    const wrapper = mount(Card, {
      attachTo: document.body,
      slots: { header: 'Title', default: 'Content' },
    })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })
})
