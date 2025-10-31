/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AGENT_DEFAULT_UID?: string
  readonly VITE_AGENT_ADD_NEW_ITEM_UID?: string
  readonly VITE_AGENT_REPORT_UID?: string
  readonly VITE_AGENT_SHIPPING_UID?: string
  readonly VITE_AGENT_VIOLATION_UID?: string
  readonly VITE_AGENT_SOCIAL_UID?: string
  readonly VITE_AGENT_A_PLUS_UID?: string
  readonly VITE_AGENT_REFUND_OPENED_UID?: string
  readonly VITE_AGENT_REFUND_NOT_DELIVERED_UID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
