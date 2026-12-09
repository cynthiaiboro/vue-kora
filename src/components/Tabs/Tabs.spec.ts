import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Tabs from './Tabs.vue'
import TabList from './TabList.vue'
import Tab from './Tab.vue'
import TabPanel from './TabPanel.vue'

const Harness = {
  components: { Tabs, TabList, Tab, TabPanel },
  props: { modelValue: { type: String, required: true } },
  emits: ['update:modelValue'],
  template: `
    <Tabs :modelValue="modelValue" @update:modelValue="$emit('update:modelValue', $event)">
      <TabList>
        <Tab value="one">One</Tab>
        <Tab value="two">Two</Tab>
        <Tab value="three">Three</Tab>
      </TabList>
      <TabPanel value="one">Panel one</TabPanel>
      <TabPanel value="two">Panel two</TabPanel>
      <TabPanel value="three">Panel three</TabPanel>
    </Tabs>
  `,
}

describe('Tabs', () => {
  it('renders tablist/tab/tabpanel roles', () => {
    const wrapper = mount(Harness, { props: { modelValue: 'one' } })
    expect(wrapper.find('[role="tablist"]').exists()).toBe(true)
    expect(wrapper.findAll('[role="tab"]')).toHaveLength(3)
    expect(wrapper.findAll('[role="tabpanel"]')).toHaveLength(3)
  })

  it('marks only the active tab as selected and gives it tabindex 0', () => {
    const wrapper = mount(Harness, { props: { modelValue: 'two' } })
    const tabs = wrapper.findAll('[role="tab"]')
    expect(tabs[1].attributes('aria-selected')).toBe('true')
    expect(tabs[1].attributes('tabindex')).toBe('0')
    expect(tabs[0].attributes('aria-selected')).toBe('false')
    expect(tabs[0].attributes('tabindex')).toBe('-1')
  })

  it('emits update:modelValue on click', async () => {
    const wrapper = mount(Harness, { props: { modelValue: 'one' } })
    await wrapper.findAll('[role="tab"]')[2].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['three'])
  })

  it('moves selection with ArrowRight/ArrowLeft, wrapping at the ends', async () => {
    const wrapper = mount(Harness, {
      props: { modelValue: 'three' },
      attachTo: document.body,
    })
    const tablist = wrapper.find('[role="tablist"]')
    await tablist.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['one'])

    await wrapper.setProps({ modelValue: 'one' })
    await tablist.trigger('keydown', { key: 'ArrowLeft' })
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual(['three'])
    wrapper.unmount()
  })

  it('Home/End jump to first/last tab', async () => {
    const wrapper = mount(Harness, { props: { modelValue: 'two' }, attachTo: document.body })
    const tablist = wrapper.find('[role="tablist"]')
    await tablist.trigger('keydown', { key: 'End' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['three'])
    await tablist.trigger('keydown', { key: 'Home' })
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual(['one'])
    wrapper.unmount()
  })

  it('only shows the active panel', () => {
    const wrapper = mount(Harness, { props: { modelValue: 'two' } })
    const panels = wrapper.findAll('[role="tabpanel"]')
    expect(panels[1].isVisible()).toBe(true)
    expect(panels[0].isVisible()).toBe(false)
  })

  it('has no accessibility violations', async () => {
    const wrapper = mount(Harness, { attachTo: document.body, props: { modelValue: 'one' } })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })
})
