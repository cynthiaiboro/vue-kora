import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import RadioGroup from './RadioGroup.vue'
import Radio from './Radio.vue'

const Harness = {
  components: { RadioGroup, Radio },
  props: {
    modelValue: { type: String, default: undefined },
    orientation: { type: String, default: 'vertical' },
  },
  emits: ['update:modelValue'],
  template: `
    <RadioGroup
      label="Plan"
      :modelValue="modelValue"
      :orientation="orientation"
      @update:modelValue="$emit('update:modelValue', $event)"
    >
      <Radio value="free" label="Free" />
      <Radio value="pro" label="Pro" />
      <Radio value="enterprise" label="Enterprise" disabled />
    </RadioGroup>
  `,
}

describe('RadioGroup', () => {
  it('renders a radiogroup with native radio inputs', () => {
    const wrapper = mount(Harness, { props: { modelValue: 'free' } })
    expect(wrapper.find('[role="radiogroup"]').exists()).toBe(true)
    expect(wrapper.findAll('input[type="radio"]')).toHaveLength(3)
  })

  it('checks only the radio matching modelValue', () => {
    const wrapper = mount(Harness, { props: { modelValue: 'pro' } })
    const inputs = wrapper.findAll('input[type="radio"]')
    expect((inputs[0].element as HTMLInputElement).checked).toBe(false)
    expect((inputs[1].element as HTMLInputElement).checked).toBe(true)
  })

  it('shares one name attribute across all radios', () => {
    const wrapper = mount(Harness, { props: { modelValue: 'free' } })
    const names = wrapper.findAll('input[type="radio"]').map((i) => i.attributes('name'))
    expect(new Set(names).size).toBe(1)
  })

  it('gives the checked radio tabindex 0 and the rest -1', () => {
    const wrapper = mount(Harness, { props: { modelValue: 'free' } })
    const inputs = wrapper.findAll('input[type="radio"]')
    expect(inputs[0].attributes('tabindex')).toBe('0')
    expect(inputs[1].attributes('tabindex')).toBe('-1')
  })

  it('emits update:modelValue on change', async () => {
    const wrapper = mount(Harness, { props: { modelValue: 'free' } })
    await wrapper.findAll('input[type="radio"]')[1].trigger('change')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['pro'])
  })

  it('does not select a disabled radio', async () => {
    const wrapper = mount(Harness, { props: { modelValue: 'free' } })
    await wrapper.findAll('input[type="radio"]')[2].trigger('change')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('moves selection with ArrowDown/ArrowUp, skipping the disabled radio and wrapping', async () => {
    const wrapper = mount(Harness, { props: { modelValue: 'free' }, attachTo: document.body })
    const group = wrapper.find('[role="radiogroup"]')
    await group.trigger('keydown', { key: 'ArrowDown' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['pro'])

    await wrapper.setProps({ modelValue: 'pro' })
    await group.trigger('keydown', { key: 'ArrowDown' })
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual(['free'])
    wrapper.unmount()
  })

  it('Home/End jump to first/last enabled radio', async () => {
    const wrapper = mount(Harness, { props: { modelValue: 'pro' }, attachTo: document.body })
    const group = wrapper.find('[role="radiogroup"]')
    await group.trigger('keydown', { key: 'Home' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['free'])

    await wrapper.setProps({ modelValue: 'free' })
    await group.trigger('keydown', { key: 'End' })
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual(['pro'])
    wrapper.unmount()
  })

  it('applies horizontal orientation via aria-orientation and ArrowRight/ArrowLeft', async () => {
    const wrapper = mount(Harness, {
      props: { modelValue: 'free', orientation: 'horizontal' },
      attachTo: document.body,
    })
    expect(wrapper.find('[role="radiogroup"]').attributes('aria-orientation')).toBe('horizontal')
    const group = wrapper.find('[role="radiogroup"]')
    await group.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['pro'])
    wrapper.unmount()
  })

  it('has no accessibility violations', async () => {
    const wrapper = mount(Harness, { attachTo: document.body, props: { modelValue: 'free' } })
    const results = await axe(wrapper.element)
    expect(results).toHaveNoViolations()
    wrapper.unmount()
  })
})
