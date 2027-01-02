import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Pagination from './Pagination.vue'

describe('Pagination', () => {
  it('renders a nav landmark labeled "pagination"', () => {
    const wrapper = mount(Pagination, { props: { modelValue: 1, totalPages: 5 } })
    expect(wrapper.find('nav').attributes('aria-label')).toBe('pagination')
  })

  it('renders every page button when the total fits without gaps', () => {
    const wrapper = mount(Pagination, { props: { modelValue: 1, totalPages: 5 } })
    const pageButtons = wrapper.findAll('.kora-pagination__page')
    expect(pageButtons.map((b) => b.text())).toEqual(['1', '2', '3', '4', '5'])
    expect(wrapper.findAll('.kora-pagination__ellipsis')).toHaveLength(0)
  })

  it('marks the current page with aria-current="page"', () => {
    const wrapper = mount(Pagination, { props: { modelValue: 3, totalPages: 5 } })
    const current = wrapper.find('[aria-current="page"]')
    expect(current.text()).toBe('3')
  })

  it('collapses distant pages into a single ellipsis when the current page is near the start', () => {
    const wrapper = mount(Pagination, { props: { modelValue: 3, totalPages: 20 } })
    const pageButtons = wrapper.findAll('.kora-pagination__page')
    expect(pageButtons.map((b) => b.text())).toEqual(['1', '2', '3', '4', '20'])
    expect(wrapper.findAll('.kora-pagination__ellipsis')).toHaveLength(1)
  })

  it('shows two ellipses when the current page is far from both ends', () => {
    const wrapper = mount(Pagination, { props: { modelValue: 10, totalPages: 20 } })
    const pageButtons = wrapper.findAll('.kora-pagination__page')
    expect(pageButtons.map((b) => b.text())).toEqual(['1', '9', '10', '11', '20'])
    expect(wrapper.findAll('.kora-pagination__ellipsis')).toHaveLength(2)
  })

  it('emits update:modelValue when a page button is clicked', async () => {
    const wrapper = mount(Pagination, { props: { modelValue: 1, totalPages: 5 } })
    await wrapper.findAll('.kora-pagination__page')[2]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([3])
  })

  it('does not emit when clicking the already-current page', async () => {
    const wrapper = mount(Pagination, { props: { modelValue: 2, totalPages: 5 } })
    await wrapper.findAll('.kora-pagination__page')[1]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('disables the previous control on the first page and emits a decrement otherwise', async () => {
    const first = mount(Pagination, { props: { modelValue: 1, totalPages: 5 } })
    expect(first.find('[aria-label="Previous page"]').attributes('disabled')).toBeDefined()

    const middle = mount(Pagination, { props: { modelValue: 3, totalPages: 5 } })
    await middle.find('[aria-label="Previous page"]').trigger('click')
    expect(middle.emitted('update:modelValue')?.[0]).toEqual([2])
  })

  it('disables the next control on the last page and emits an increment otherwise', async () => {
    const last = mount(Pagination, { props: { modelValue: 5, totalPages: 5 } })
    expect(last.find('[aria-label="Next page"]').attributes('disabled')).toBeDefined()

    const middle = mount(Pagination, { props: { modelValue: 3, totalPages: 5 } })
    await middle.find('[aria-label="Next page"]').trigger('click')
    expect(middle.emitted('update:modelValue')?.[0]).toEqual([4])
  })

  it('disables every control when the disabled prop is set', () => {
    const wrapper = mount(Pagination, { props: { modelValue: 3, totalPages: 5, disabled: true } })
    wrapper.findAll('button').forEach((button) => {
      expect(button.attributes('disabled')).toBeDefined()
    })
  })

  it('supports a custom aria-label', () => {
    const wrapper = mount(Pagination, { props: { modelValue: 1, totalPages: 5, label: 'Search results pages' } })
    expect(wrapper.find('nav').attributes('aria-label')).toBe('Search results pages')
  })

  it('has no accessibility violations', async () => {
    const wrapper = mount(Pagination, { attachTo: document.body, props: { modelValue: 5, totalPages: 20 } })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })
})
