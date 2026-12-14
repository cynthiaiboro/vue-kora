export interface TabsProps {
  /** Value of the currently active tab (v-model). */
  modelValue: string
  /** Layout orientation; controls which arrow keys move focus between tabs. */
  orientation?: 'horizontal' | 'vertical'
}
