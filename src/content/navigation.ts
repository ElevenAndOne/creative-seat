/** Header destinations (desktop and mobile), in the Figma navbar's order. */
export const navigation = [
  { id: 'work', label: 'Work', href: '/#work' },
  { id: 'services', label: 'Services', href: '/#services' },
  { id: 'pricing', label: 'Pricing', href: '/#pricing' },
] as const

/** Footer destinations: the header's, plus the FAQs. */
export const footerNavigation = [
  { id: 'services', label: 'Services', href: '/#services' },
  { id: 'work', label: 'Our work', href: '/#work' },
  { id: 'resources', label: 'FAQs', href: '/#resources' },
  { id: 'pricing', label: 'Pricing', href: '/#pricing' },
] as const

/** The legal pages (src/pages/*.md), linked from the footer's bottom row and from each other. */
export const legalNavigation = [
  { id: 'privacy', label: 'Privacy Policy', href: '/privacy-policy' },
  { id: 'terms', label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { id: 'refunds', label: 'Refund Policy', href: '/refund-policy' },
] as const
