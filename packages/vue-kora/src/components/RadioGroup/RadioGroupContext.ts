import type { InjectionKey, Ref } from 'vue'

export interface RadioEntry {
  value: string
  el: HTMLElement
  disabled: boolean
}

export interface RadioGroupContext {
  name: string
  modelValue: Ref<string | undefined>
  disabled: boolean
  orientation: 'horizontal' | 'vertical'
  radios: Ref<RadioEntry[]>
  select: (value: string) => void
  register: (entry: RadioEntry) => void
  unregister: (value: string) => void
  idFor: (value: string) => string
}

export const RadioGroupContextKey: InjectionKey<RadioGroupContext> = Symbol('kora-radio-group-context')
