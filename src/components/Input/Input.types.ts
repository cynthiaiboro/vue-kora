export interface InputProps {
  /** Current value (v-model). */
  modelValue?: string
  /** Visible label text — always rendered, associated via for/id. */
  label: string
  /** Native input type. */
  type?: 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url'
  /** Placeholder text. */
  placeholder?: string
  /** Supplementary help text shown below the field when there is no error. */
  helpText?: string
  /** Error message; when set, marks the field invalid and is announced via aria-describedby. */
  error?: string
  /** Disables the field. */
  disabled?: boolean
  /** Marks the field as required and appends a visual/aria indicator. */
  required?: boolean
}
