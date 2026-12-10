let counter = 0

/** Generates a stable, unique id for associating labels/aria attributes across a component instance. */
export function useId(prefix = 'kora'): string {
  counter += 1
  return `${prefix}-${counter}`
}
