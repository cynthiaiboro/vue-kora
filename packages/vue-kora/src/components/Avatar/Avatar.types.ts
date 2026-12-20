export type AvatarSize = 'sm' | 'md' | 'lg'

export interface AvatarProps {
  /** Image URL. When omitted, or if it fails to load, the initials fallback is shown instead. */
  src?: string
  /** Person's name — used both to derive the initials fallback and as the default accessible label. */
  name?: string
  /** Accessible label override. Falls back to `name` when omitted. */
  alt?: string
  /** Size variant. */
  size?: AvatarSize
}
