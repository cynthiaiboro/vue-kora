export interface CardProps {
  /** Shadow/elevation level of the card surface. */
  elevation?: 'flat' | 'sm' | 'md' | 'lg'
  /** Removes the default padding, useful when content manages its own spacing. */
  noPadding?: boolean
}
