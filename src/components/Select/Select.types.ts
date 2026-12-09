export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps {
  /** Currently selected option value (v-model). */
  modelValue?: string | null
  /** Options rendered in the listbox. */
  options: SelectOption[]
  /** Visible label text, associated via aria-labelledby. */
  label: string
  /** Text shown when nothing is selected. */
  placeholder?: string
  /** Disables the whole control. */
  disabled?: boolean
}
