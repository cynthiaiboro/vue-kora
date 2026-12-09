export interface TooltipProps {
  /** Text content of the tooltip. */
  text: string
  /** Side of the trigger the tooltip appears on. */
  placement?: 'top' | 'bottom' | 'left' | 'right'
  /** Delay in ms before showing on hover. */
  openDelay?: number
}
