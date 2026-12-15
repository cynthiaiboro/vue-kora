export interface RadioGroupProps {
  /** Value of the currently selected radio (v-model). */
  modelValue?: string
  /** Name attribute shared by all radios in the group (native radio grouping). Auto-generated if omitted. */
  name?: string
  /** Disables every radio in the group. */
  disabled?: boolean
  /** Layout orientation; controls which arrow keys move selection between radios. */
  orientation?: 'horizontal' | 'vertical'
  /** Accessible label for the group, set as aria-label on the radiogroup container. */
  label?: string
}
