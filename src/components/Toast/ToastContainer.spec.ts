import { describe, it, expect, afterEach, beforeEach, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import ToastContainer from './ToastContainer.vue'
import { useToast } from '../../composables/useToast'

const { toasts, toast, dismiss } = useToast()

function region() {
  return document.body.querySelector('[role="region"]')
}

describe('ToastContainer', () => {
  let wrapper: VueWrapper | undefined

  beforeEach(() => {
    vi.useFakeTimers()
    toasts.splice(0, toasts.length)
  })

  afterEach(() => {
    wrapper?.unmount()
    toasts.splice(0, toasts.length)
    vi.useRealTimers()
  })

  it('renders an aria-live region', () => {
    wrapper = mount(ToastContainer, { attachTo: document.body })
    const live = document.body.querySelector('[aria-live="polite"]')
    expect(live).not.toBeNull()
  })

  it('renders a toast added via the toast() composable', async () => {
    wrapper = mount(ToastContainer, { attachTo: document.body })
    toast('Saved successfully', { variant: 'success' })
    await wrapper.vm.$nextTick()
    const el = region()?.querySelector('.kora-toast--success')
    expect(el?.textContent).toContain('Saved successfully')
  })

  it('auto-dismisses after the given duration', async () => {
    wrapper = mount(ToastContainer, { attachTo: document.body })
    toast('Will disappear', { duration: 1000 })
    await wrapper.vm.$nextTick()
    expect(region()?.querySelectorAll('.kora-toast')).toHaveLength(1)

    vi.advanceTimersByTime(1000)
    await wrapper.vm.$nextTick()
    expect(region()?.querySelectorAll('.kora-toast')).toHaveLength(0)
  })

  it('does not auto-dismiss when duration is 0', async () => {
    wrapper = mount(ToastContainer, { attachTo: document.body })
    toast('Persistent', { duration: 0 })
    await wrapper.vm.$nextTick()
    vi.advanceTimersByTime(60_000)
    await wrapper.vm.$nextTick()
    expect(region()?.querySelectorAll('.kora-toast')).toHaveLength(1)
  })

  it('dismisses a toast manually via its dismiss button', async () => {
    wrapper = mount(ToastContainer, { attachTo: document.body })
    const id = toast('Manual dismiss')
    await wrapper.vm.$nextTick()
    region()?.querySelector<HTMLElement>('.kora-toast__dismiss')?.click()
    await wrapper.vm.$nextTick()
    expect(toasts.find((t) => t.id === id)).toBeUndefined()
  })

  it('dismiss() removes a toast by id', () => {
    const id = toast('Remove me', { duration: 0 })
    expect(toasts.some((t) => t.id === id)).toBe(true)
    dismiss(id)
    expect(toasts.some((t) => t.id === id)).toBe(false)
  })

  it('has no accessibility violations with toasts visible', async () => {
    vi.useRealTimers()
    wrapper = mount(ToastContainer, { attachTo: document.body })
    toast('Accessible toast', { duration: 0 })
    await wrapper.vm.$nextTick()
    const results = await axe(document.body)
    expect(results).toHaveNoViolations()
  })
})
