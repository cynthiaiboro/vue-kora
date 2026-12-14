export interface CheckboxProps {
  /** Checked state of the checkbox (v-model). */
  modelValue?: boolean
  /** Shows a dash instead of a checkmark and sets aria-checked="mixed". Visual/semantic only — does not affect modelValue. */
  indeterminate?: boolean
  /** Disables interaction. */
  disabled?: boolean
  /** Visible label text. Prefer this over an external <label> so the hit target stays associated. */
  label?: string
}
