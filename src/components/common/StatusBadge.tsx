import type { ReactNode } from 'react'

export type Tone = 'success' | 'warning' | 'danger' | 'info' | 'neutral'

const SOLID: Record<Tone, string> = {
  success: 'bg-success-bg text-success-fg',
  warning: 'bg-warning-bg text-warning-fg',
  danger: 'bg-danger-bg text-danger-fg',
  info: 'bg-info-bg text-info-fg',
  neutral: 'bg-neutral-bg text-neutral-fg',
}
const OUTLINE: Record<Tone, string> = {
  success: 'border border-success-fg text-success-fg',
  warning: 'border border-warning-fg text-warning-fg',
  danger: 'border border-danger-fg text-danger-fg',
  info: 'border border-info-fg text-info-fg',
  neutral: 'border border-neutral-fg text-neutral-fg',
}

/** Status is always text (plus an optional icon), never color alone. */
export function StatusBadge({
  tone,
  outlined = false,
  icon,
  children,
}: {
  tone: Tone
  outlined?: boolean
  icon?: ReactNode
  children: ReactNode
}) {
  return (
    <span
      className={`inline-flex h-6 items-center gap-1 rounded-badge px-2 text-label ${outlined ? OUTLINE[tone] : SOLID[tone]}`}
    >
      {icon}
      {children}
    </span>
  )
}
