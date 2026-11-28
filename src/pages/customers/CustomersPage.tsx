import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { ChartCard } from '../../components/charts/ChartCard'
import { RiskBadge, SegmentBadge } from '../../components/common/Badges'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { KpiGrid } from '../../components/common/KPICard'
import { PageHeader } from '../../components/common/PageHeader'
import { TabPanel, Tabs, useUrlTab } from '../../components/common/Tabs'
import { EmptyCard } from '../../components/feedback/EmptyCard'
import { FilterBar } from '../../components/filters/FilterBar'
import { makeColumns } from '../../components/tables/columns'
import { DataTable } from '../../components/tables/DataTable'
import { TAB_FILTERS } from '../../config/filters'
import type { RfmSegment, RiskBand } from '../../types'

const TABS = ['directory', 'segmentation', 'risk'] as const
const SEGMENTS: RfmSegment[] = [
  'champions',
  'loyal',
  'potential',
  'new',
  'needsAttention',
  'atRisk',
  'hibernating',
  'lost',
]
const STATUSES = ['active', 'declining', 'atRisk', 'lost'] as const

export function CustomersPage() {
  const { t } = useTranslation('customers')
  const { t: tc } = useTranslation()
  const navigate = useNavigate()
  const [tab, setTab] = useUrlTab(TABS)

  const customerColumns = makeColumns(
    t,
    'directory.columns',
    ['code', 'sector', 'region', 'rep', 'segment', 'status', 'risk', 'lastPurchase', 'totalSales'],
    {
      numeric: ['totalSales'],
      render: {
        segment: (r) => <SegmentBadge value={r.segment as RfmSegment} />,
        risk: (r) => <RiskBadge value={r.risk as RiskBand} />,
      },
    },
  )
  const riskColumns = makeColumns(
    t,
    'risk.columns',
    ['code', 'sector', 'region', 'rep', 'risk', 'decline', 'lastPurchase', 'action'],
    {
      numeric: ['decline'],
      render: { risk: (r) => <RiskBadge value={r.risk as RiskBand} /> },
    },
  )

  return (
    <>
      <PageHeader title={tc('nav:customers')} description={t('description')} />
      <Tabs
        label={t('tabsLabel')}
        value={tab}
        onChange={setTab}
        tabs={TABS.map((id) => ({ id, label: t(`tabs.${id}`) }))}
      />
      <FilterBar filters={TAB_FILTERS.customers[tab as keyof typeof TAB_FILTERS.customers]} />

      <TabPanel id={tab}>
        {tab === 'directory' && (
          <>
            <KpiGrid items={STATUSES.map((s) => ({ label: t(`status.${s}`), unit: t('status.unit') }))} />
            <DataTable
              title={t('directory.title')}
              columns={customerColumns}
              onRowClick={(row) => navigate(`/customers/${String(row.code)}`)}
              actions={
                <Button variant="secondary" onClick={() => navigate('/customers/preview')}>
                  {t('directory.preview')}
                </Button>
              }
            />
          </>
        )}

        {tab === 'segmentation' && (
          <div className="grid grid-cols-12 gap-4">
            <ChartCard
              className="col-span-12 lg:col-span-8"
              title={t('segmentation.rfmTitle')}
              xLabel={t('segmentation.x')}
              yLabel={t('segmentation.y')}
            />
            <Card title={t('segmentation.legend')} large className="col-span-12 lg:col-span-4">
              <ul className="flex flex-col gap-3">
                {SEGMENTS.map((s) => (
                  <li key={s} className="flex items-center justify-between">
                    <SegmentBadge value={s} />
                    <span className="tabular-nums text-fg-secondary">—</span>
                  </li>
                ))}
              </ul>
            </Card>
            <ChartCard
              className="col-span-12"
              title={t('segmentation.matrixTitle')}
              xLabel={t('segmentation.matrixX')}
              yLabel={t('segmentation.matrixY')}
            />
          </div>
        )}

        {tab === 'risk' && (
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 lg:col-span-8">
              <DataTable title={t('risk.tableTitle')} columns={riskColumns} />
            </div>
            <EmptyCard
              className="col-span-12 lg:col-span-4"
              title={t('risk.explanation')}
              reason={tc('empty.noCustomer')}
            />
            <EmptyCard className="col-span-12" title={t('risk.alerts')} />
          </div>
        )}
      </TabPanel>
    </>
  )
}
