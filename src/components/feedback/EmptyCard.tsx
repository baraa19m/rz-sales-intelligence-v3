import { Card } from '../common/Card'
import { EmptyState } from './states'

export function EmptyCard({
  title,
  reason,
  hint,
  className = '',
}: {
  title: string
  reason?: string
  hint?: string
  className?: string
}) {
  return (
    <Card title={title} className={className}>
      <EmptyState reason={reason} hint={hint} />
    </Card>
  )
}
