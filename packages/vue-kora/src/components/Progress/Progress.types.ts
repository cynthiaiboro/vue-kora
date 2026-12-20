export interface ProgressProps {
  /** Current value. Ignored (and `aria-valuenow` omitted) when `indeterminate` is true. */
  value?: number
  /** Maximum value the bar represents. */
  max?: number
  /** Renders a continuously animated bar with no known completion percentage. */
  indeterminate?: boolean
  /** Accessible label for the progress bar (there's no visible text label by default). */
  label?: string
}
