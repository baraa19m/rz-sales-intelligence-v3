import type { ReactNode } from 'react'
import { Card } from '../common/Card'
import { ErrorState, SkeletonLoader } from '../feedback/states'
import { EmptyChart } from './EmptyChart'

type Props = {
  title: string
  xLabel?: string
  yLabel?: string
  hasData?: boolean
  status?: 'ready' | 'loading' | 'error'
  onRetry?: () => void
  action?: ReactNode
  className?: string
  children?: ReactNode
}

/** Chart container that owns its own loading, empty and error states. */
export function ChartCard({
  title,
  xLabel,
  yLabel,
  hasData = false,
  status = 'ready',
  onRetry,
  action,
  className = '',
  children,
}: Props) {
  return (
    <Card title={title} action={action} large className={className}>
      <div className="h-64">
        {status === 'loading' && <SkeletonLoader lines={6} />}
        {status === 'error' && <ErrorState onRetry={onRetry} />}
        {status === 'ready' && (hasData ? children : <EmptyChart title={title} xLabel={xLabel} yLabel={yLabel} />)}
      </div>
    </Card>
  )
}
