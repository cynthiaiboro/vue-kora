import type { InjectionKey, Ref } from 'vue'

export interface TabEntry {
  value: string
  el: HTMLElement
}

export interface TabsContext {
  activeValue: Ref<string>
  tabs: Ref<TabEntry[]>
  orientation: 'horizontal' | 'vertical'
  select: (value: string) => void
  register: (entry: TabEntry) => void
  unregister: (value: string) => void
  idFor: (kind: 'tab' | 'panel', value: string) => string
}

export const TabsContextKey: InjectionKey<TabsContext> = Symbol('kora-tabs-context')
