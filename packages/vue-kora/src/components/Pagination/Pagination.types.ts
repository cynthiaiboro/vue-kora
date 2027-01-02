export interface PaginationProps {
  /** Current page, 1-indexed. */
  modelValue: number
  /** Total number of pages. */
  totalPages: number
  /** How many page numbers to always show at the start and end of the range. */
  boundaryCount?: number
  /** How many page numbers to show on each side of the current page. */
  siblingCount?: number
  /** Disables every control in the pagination. */
  disabled?: boolean
  /** Accessible label for the `nav` landmark. */
  label?: string
}
