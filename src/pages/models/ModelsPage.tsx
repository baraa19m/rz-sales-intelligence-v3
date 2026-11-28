import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ChartCard } from '../../components/charts/ChartCard'
import { PageHeader } from '../../components/common/PageHeader'
import { StatusBadge } from '../../components/common/StatusBadge'
import { EmptyCard } from '../../components/feedback/EmptyCard'
import { FilterBar } from '../../components/filters/FilterBar'
import { makeColumns } from '../../components/tables/columns'
import { DataTable } from '../../components/tables/DataTable'
import { PAGE_FILTERS } from '../../config/filters'
import { useFormat } from '../../hooks/useFormat'

const MODEL_IDS = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9'] as const
const FIELDS = ['name', 'version', 'status', 'lastRun'] as const

export function ModelsPage() {
  const { t } = useTranslation('models')
  const { t: tc } = useTranslation()
  const f = useFormat()
  const [params, setParams] = useSearchParams()
  const selected = MODEL_IDS.find((id) => id === params.get('model'))
  const select = (id: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set('model', id)
        return next
      },
      { replace: true },
    )

  return (
    <>
      <PageHeader title={tc('nav:models')} description={t('description')} />
      <FilterBar filters={PAGE_FILTERS.models} />

      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MODEL_IDS.map((id, i) => {
          const label = `M${f.number(i + 1)}`
          const active = id === selected
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => select(id)}
              className={`rounded-card border bg-surface p-4 text-start focus-visible:ring-2 focus-visible:ring-focus ${active ? 'border-brand-red' : 'border-line hover:bg-surface-2'}`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="text-card-title">{label}</span>
                <StatusBadge tone="neutral">—</StatusBadge>
              </div>
              <dl className="grid grid-cols-2 gap-2 text-body">
                {FIELDS.filter((k) => k !== 'status').map((k) => (
                  <div key={k}>
                    <dt className="text-caption text-fg-muted">{t(`fields.${k}`)}</dt>
                    <dd>—</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-caption text-fg-muted">{tc('empty.noModel')}</p>
            </button>
          )
        })}
      </div>

      <h2 className="mb-3 text-section">
        {selected ? t('detail.title', { id: `M${f.number(MODEL_IDS.indexOf(selected) + 1)}` }) : t('detail.select')}
      </h2>
      <div className="grid grid-cols-12 gap-4">
        <ChartCard
          className="col-span-12 lg:col-span-4"
          title={t('metrics.title')}
          xLabel={t('metrics.x')}
          yLabel={t('metrics.y')}
        />
        <ChartCard
          className="col-span-12 lg:col-span-4"
          title={t('history.title')}
          xLabel={t('history.x')}
          yLabel={t('history.y')}
        />
        <EmptyCard className="col-span-12 lg:col-span-4" title={t('alerts.title')} reason={tc('empty.noModel')} />
        <div className="col-span-12">
          <DataTable
            title={t('targets.title')}
            columns={makeColumns(t, 'targets.columns', ['metric', 'value', 'baseline', 'target'], {
              numeric: ['value', 'baseline', 'target'],
            })}
          />
        </div>
      </div>
    </>
  )
}
