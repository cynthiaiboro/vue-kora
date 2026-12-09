import { describe, it, expect, afterEach } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import { axe } from '../../../tests/setup'
import Modal from './Modal.vue'

function mountModal(props: Record<string, unknown> = {}) {
  return mount(Modal, {
    props: { modelValue: true, title: 'Confirm action', ...props },
    slots: { default: 'Are you sure you want to continue?' },
    attachTo: document.body,
  })
}

function dialog(): HTMLElement | null {
  return document.body.querySelector('[role="dialog"]')
}

function closeButton(): HTMLElement | null {
  return document.body.querySelector('.kora-modal__close')
}

function backdrop(): HTMLElement | null {
  return document.body.querySelector('.kora-modal-backdrop')
}

describe('Modal', () => {
  let wrapper: VueWrapper | undefined

  afterEach(() => {
    wrapper?.unmount()
    document.body.style.overflow = ''
  })

  it('renders with role=dialog and aria-modal when open', () => {
    wrapper = mountModal()
    const el = dialog()
    expect(el).not.toBeNull()
    expect(el?.getAttribute('aria-modal')).toBe('true')
  })

  it('labels the dialog via aria-labelledby pointing to the title', () => {
    wrapper = mountModal()
    const labelledby = dialog()?.getAttribute('aria-labelledby')
    expect(document.getElementById(labelledby ?? '')?.textContent).toBe('Confirm action')
  })

  it('does not render the dialog when closed', () => {
    wrapper = mountModal({ modelValue: false })
    expect(dialog()).toBeNull()
  })

  it('emits update:modelValue(false) and close when the close button is clicked', async () => {
    wrapper = mountModal()
    closeButton()?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false])
    expect(wrapper.emitted('close')).toHaveLength(1)
  })

  it('closes on Escape by default', async () => {
    wrapper = mountModal()
    dialog()?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false])
  })

  it('does not close on Escape when closeOnEsc is false', async () => {
    wrapper = mountModal({ closeOnEsc: false })
    dialog()?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('closes on backdrop click when closeOnOutsideClick is true', async () => {
    wrapper = mountModal()
    const el = backdrop()
    el?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
    await wrapper.vm.$nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false])
  })

  it('moves focus into the dialog when opened', async () => {
    wrapper = mountModal()
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(dialog()?.contains(document.activeElement)).toBe(true)
  })

  it('locks body scroll while open and restores it on close', async () => {
    wrapper = mountModal({ modelValue: true })
    expect(document.body.style.overflow).toBe('hidden')
    await wrapper.setProps({ modelValue: false })
    expect(document.body.style.overflow).toBe('')
  })

  it('has no accessibility violations', async () => {
    wrapper = mountModal()
    const results = await axe(document.body)
    expect(results).toHaveNoViolations()
  })
})
