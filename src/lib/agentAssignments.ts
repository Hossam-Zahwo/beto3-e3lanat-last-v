import { IssueValue, normalizeIssueValue } from './issueTypes'

const splitEnvList = (value?: string) =>
  value
    ? value
        .split(',')
        .map(entry => entry.trim())
        .filter(Boolean)
    : []

const DEFAULT_AGENT_UIDS = splitEnvList(import.meta.env.VITE_AGENT_DEFAULT_UID)

const ISSUE_AGENT_UIDS: Record<IssueValue, string[]> = {
  add_new_item: splitEnvList(import.meta.env.VITE_AGENT_ADD_NEW_ITEM_UID),
  report_about_safety: splitEnvList(import.meta.env.VITE_AGENT_REPORT_UID),
  shipping: splitEnvList(import.meta.env.VITE_AGENT_SHIPPING_UID),
  product_ownership_violation: splitEnvList(import.meta.env.VITE_AGENT_VIOLATION_UID),
  social_media_campaigns: splitEnvList(import.meta.env.VITE_AGENT_SOCIAL_UID),
  a_plus: splitEnvList(import.meta.env.VITE_AGENT_A_PLUS_UID),
  refund_products_opened: splitEnvList(import.meta.env.VITE_AGENT_REFUND_OPENED_UID),
  refund_not_delivered: splitEnvList(import.meta.env.VITE_AGENT_REFUND_NOT_DELIVERED_UID),
}

export const resolveAssigneeForIssue = (issue?: string | null): string | undefined => {
  const normalized = normalizeIssueValue(issue)
  if (normalized) {
    const candidates = ISSUE_AGENT_UIDS[normalized]
    if (candidates && candidates.length > 0) {
      return candidates[0]
    }
  }
  return DEFAULT_AGENT_UIDS[0]
}

export const getAgentCandidatesForIssue = (issue?: string | null): string[] => {
  const normalized = normalizeIssueValue(issue)
  if (normalized) {
    const candidates = ISSUE_AGENT_UIDS[normalized]
    if (candidates && candidates.length > 0) {
      return candidates
    }
  }
  return DEFAULT_AGENT_UIDS
}
