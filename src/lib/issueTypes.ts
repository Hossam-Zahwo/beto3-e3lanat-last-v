export const ISSUE_TYPES = [
  { label: 'Add new item', value: 'add_new_item' },
  { label: 'Report about safety', value: 'report_about_safety' },
  { label: 'Shipping', value: 'shipping' },
  { label: 'Product ownership violation', value: 'product_ownership_violation' },
  { label: 'Social media campaigns', value: 'social_media_campaigns' },
  { label: 'A+', value: 'a_plus' },
  { label: 'Refund for products opened', value: 'refund_products_opened' },
  { label: 'Refund for products not delivered', value: 'refund_not_delivered' },
] as const

export type IssueValue = (typeof ISSUE_TYPES)[number]['value']

export const ISSUE_LABEL_MAP: Record<IssueValue, string> = ISSUE_TYPES.reduce(
  (acc, issue) => {
    acc[issue.value] = issue.label
    return acc
  },
  {} as Record<IssueValue, string>
)

const ISSUE_ALIAS_MAP: Record<string, IssueValue> = {
  add_new_item: 'add_new_item',
  'add new item': 'add_new_item',
  report_about_safety: 'report_about_safety',
  'report about safety': 'report_about_safety',
  shipping: 'shipping',
  'product ownership violation': 'product_ownership_violation',
  product_ownership_violation: 'product_ownership_violation',
  'social media campaigns': 'social_media_campaigns',
  social_media_campaigns: 'social_media_campaigns',
  a_plus: 'a_plus',
  'a+': 'a_plus',
  'refund products opened': 'refund_products_opened',
  'refund for products opened': 'refund_products_opened',
  refund_products_opened: 'refund_products_opened',
  'refund products not delivered': 'refund_not_delivered',
  'refund for products not delivered': 'refund_not_delivered',
  refund_not_delivered: 'refund_not_delivered',
}

export const normalizeIssueValue = (issue?: string | null): IssueValue | undefined => {
  if (!issue) return undefined
  const normalized = issue.trim().toLowerCase().replace(/\s+/g, '_')
  if ((ISSUE_LABEL_MAP as Record<string, string>)[normalized]) {
    return normalized as IssueValue
  }
  return ISSUE_ALIAS_MAP[normalized]
}

export const getIssueLabel = (issue?: string | null): string => {
  if (!issue) return '—'
  const normalized = normalizeIssueValue(issue)
  if (normalized && ISSUE_LABEL_MAP[normalized]) {
    return ISSUE_LABEL_MAP[normalized]
  }
  return issue.replace(/_/g, ' ')
}
