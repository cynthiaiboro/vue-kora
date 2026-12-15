export type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'neutral'

export interface BadgeProps {
  /** Visual/semantic variant. */
  variant?: BadgeVariant
}
