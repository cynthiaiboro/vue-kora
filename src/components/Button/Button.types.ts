export interface ButtonProps {
  /** Visual style of the button. */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  /** Size of the button. */
  size?: 'sm' | 'md' | 'lg'
  /** Disables the button and prevents interaction. */
  disabled?: boolean
  /** Shows a loading spinner and disables interaction while true. */
  loading?: boolean
  /** Renders as an anchor tag when provided, otherwise a native button. */
  href?: string
  /** Native button type, ignored when `href` is set. */
  type?: 'button' | 'submit' | 'reset'
}
