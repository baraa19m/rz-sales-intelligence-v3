import { AlertTriangle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { ActionType, RfmSegment, RiskBand } from '../../types'
import { StatusBadge, type Tone } from './StatusBadge'

const WARN = <AlertTriangle size={14} aria-hidden />
const SEGMENTS: Record<RfmSegment, { tone: Tone; outlined?: boolean; icon?: boolean }> = {
  champions: { tone: 'success' },
  loyal: { tone: 'info' },
  potential: { tone: 'info', outlined: true },
  new: { tone: 'neutral' },
  needsAttention: { tone: 'warning', icon: true },
  atRisk: { tone: 'danger', icon: true },
  hibernating: { tone: 'neutral', outlined: true },
  lost: { tone: 'danger', outlined: true, icon: true },
}
const RISKS: Record<RiskBand, { tone: Tone; icon?: boolean }> = {
  high: { tone: 'danger', icon: true },
  medium: { tone: 'warning', icon: true },
  low: { tone: 'success' },
}
const ACTIONS: Record<ActionType, { tone: Tone; icon?: boolean }> = {
  winBack: { tone: 'danger', icon: true },
  retain: { tone: 'warning', icon: true },
  crossSell: { tone: 'info' },
  grow: { tone: 'success' },
}

export function SegmentBadge({ value }: { value: RfmSegment }) {
  const { t } = useTranslation()
  const c = SEGMENTS[value]
  return (
    <StatusBadge tone={c.tone} outlined={c.outlined} icon={c.icon ? WARN : undefined}>
      {t(`badges.segment.${value}`)}
    </StatusBadge>
  )
}
export function RiskBadge({ value }: { value: RiskBand }) {
  const { t } = useTranslation()
  const c = RISKS[value]
  return (
    <StatusBadge tone={c.tone} icon={c.icon ? WARN : undefined}>
      {t(`badges.risk.${value}`)}
    </StatusBadge>
  )
}
export function ActionBadge({ value }: { value: ActionType }) {
  const { t } = useTranslation()
  const c = ACTIONS[value]
  return (
    <StatusBadge tone={c.tone} icon={c.icon ? WARN : undefined}>
      {t(`badges.action.${value}`)}
    </StatusBadge>
  )
}
