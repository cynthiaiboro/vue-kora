import type { InjectionKey, Ref } from 'vue'

export interface AccordionItemEntry {
  value: string
  el: HTMLElement
  disabled: boolean
}

export interface AccordionContext {
  type: 'single' | 'multiple'
  disabled: boolean
  openValues: Ref<string[]>
  items: Ref<AccordionItemEntry[]>
  isOpen: (value: string) => boolean
  toggle: (value: string) => void
  register: (entry: AccordionItemEntry) => void
  unregister: (value: string) => void
  idFor: (kind: 'trigger' | 'panel', value: string) => string
}

export const AccordionContextKey: InjectionKey<AccordionContext> = Symbol('kora-accordion-context')
