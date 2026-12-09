export interface ModalProps {
  /** Open state of the modal (v-model). */
  modelValue: boolean
  /** Title used for the dialog's accessible name. */
  title: string
  /** Closes the modal when Escape is pressed. */
  closeOnEsc?: boolean
  /** Closes the modal when clicking the backdrop outside the dialog panel. */
  closeOnOutsideClick?: boolean
}
