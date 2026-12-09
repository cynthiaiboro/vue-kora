import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Tooltip from './Tooltip.vue'

const TriggerTemplate = `
  <Tooltip text="Helpful hint">
    <template #default="{ describedby }">
      <button :aria-describedby="describedby">Trigger</button>
    </template>
  </Tooltip>
`

describe('Tooltip', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('is hidden by default', () => {
    const wrapper = mount({ components: { Tooltip }, template: TriggerTemplate })
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(false)
  })

  it('shows on hover after the open delay and hides on mouseleave', async () => {
    const wrapper = mount({ components: { Tooltip }, template: TriggerTemplate })
    await wrapper.find('.kora-tooltip-wrapper').trigger('mouseenter')
    vi.advanceTimersByTime(200)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('[role="tooltip"]').text()).toBe('Helpful hint')

    await wrapper.find('.kora-tooltip-wrapper').trigger('mouseleave')
    await wrapper.vm.$nextTick()
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(false)
  })

  it('shows on focus and hides on Escape', async () => {
    const wrapper = mount({ components: { Tooltip }, template: TriggerTemplate })
    await wrapper.find('.kora-tooltip-wrapper').trigger('focusin')
    vi.advanceTimersByTime(200)
    await wrapper.vm.$nextTick()
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(true)

    await wrapper.find('.kora-tooltip-wrapper').trigger('keydown', { key: 'Escape' })
    await wrapper.vm.$nextTick()
    expect(wrapper.find('[role="tooltip"]').exists()).toBe(false)
  })

  it('links trigger to tooltip via aria-describedby', async () => {
    const wrapper = mount({ components: { Tooltip }, template: TriggerTemplate })
    await wrapper.find('.kora-tooltip-wrapper').trigger('focusin')
    vi.advanceTimersByTime(200)
    await wrapper.vm.$nextTick()
    const describedBy = wrapper.find('button').attributes('aria-describedby')
    expect(wrapper.find(`#${describedBy}`).exists()).toBe(true)
  })

  it('has no accessibility violations while visible', async () => {
    vi.useRealTimers()
    const wrapper = mount(
      { components: { Tooltip }, template: TriggerTemplate },
      { attachTo: document.body },
    )
    await wrapper.find('.kora-tooltip-wrapper').trigger('focusin')
    await new Promise((resolve) => setTimeout(resolve, 210))
    await wrapper.vm.$nextTick()
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })
})
