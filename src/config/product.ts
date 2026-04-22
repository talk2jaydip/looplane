export interface NavItem {
  to: string
  label: string
  end?: boolean
}

export const productMetadata = {
  name: 'Looplane',
  brandMark: 'LL',
  tagline: 'State-first interview prep',
} as const

export const productLabels = {
  topicSingular: 'topic',
  topicPlural: 'Topics',
  pathPlural: 'Paths',
} as const

export const marketingNavItems: NavItem[] = [
  { to: '/', label: 'Home', end: true },
  { to: '/problems', label: 'Practice' },
  { to: '/patterns', label: 'Study' },
  { to: '/courses', label: 'Courses' },
  { to: '/pricing', label: 'Pricing' },
]

export const primaryNavItems: NavItem[] = [
  { to: '/problems', label: 'Practice' },
  { to: '/patterns', label: 'Patterns' },
  { to: '/categories', label: productLabels.topicPlural },
  { to: '/courses', label: 'Courses' },
  { to: '/fast-track', label: productLabels.pathPlural },
]
