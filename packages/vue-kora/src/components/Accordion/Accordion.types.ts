export interface AccordionProps {
  /** Open item value(s), v-model. A string for type="single" (or undefined when closed), a string[] for type="multiple". */
  modelValue?: string | string[]
  /** Whether at most one item can be open at a time, or several at once. */
  type?: 'single' | 'multiple'
  /** For type="single": whether the open item can be collapsed, leaving none open. */
  collapsible?: boolean
  /** Disables every item in the accordion. */
  disabled?: boolean
}
