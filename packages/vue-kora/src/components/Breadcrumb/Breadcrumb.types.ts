export interface BreadcrumbItem {
  /** Visible label for the crumb. */
  label: string
  /** Destination URL. Ignored on the last item, which always renders as the current page. */
  href?: string
}

export interface BreadcrumbProps {
  /** Ordered list of crumbs from root to current page. */
  items: BreadcrumbItem[]
  /** Character(s) rendered between crumbs, hidden from assistive tech. */
  separator?: string
}
