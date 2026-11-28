import { ArrowLeft } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router-dom'
import { PermissionGuard } from '../../components/access/PermissionGuard'
import { ChartCard } from '../../components/charts/ChartCard'
import { Button } from '../../components/common/Button'
import { Breadcrumbs } from '../../components/common/Breadcrumbs'
import { Card } from '../../components/common/Card'
import { FeedbackControls } from '../../components/common/FeedbackControls'
import { KpiGrid } from '../../components/common/KPICard'
import { PageHeader } from '../../components/common/PageHeader'
import { StatusBadge } from '../../components/common/StatusBadge'
import { TabPanel, Tabs, useUrlTab } from '../../components/common/Tabs'
import { EmptyCard } from '../../components/feedback/EmptyCard'
import { FilterBar } from '../../components/filters/FilterBar'
import { makeColumns } from '../../components/tables/columns'
import { DataTable } from '../../components/tables/DataTable'
import { TAB_FILTERS } from '../../config/filters'

const TABS = ['overview', 'purchases', 'risk', 'recommendations', 'feedback'] as const

/** Customers are identified by code only. The preview route shows the structure without inventing a customer. */
export function Customer360Page() {
  const { t } = useTranslation('customer360')
  const { t: tc } = useTranslation()
  const navigate = useNavigate()
  const { customerId } = useParams()
  const [tab, setTab] = useUrlTab(TABS)
  const isPreview = !customerId || customerId === 'preview'
  const code = isPreview ? tc('empty.noCustomer') : customerId

  const fields = [
    { label: t('header.code'), value: code },
    { label: t('header.sector'), value: '—' },
    { label: t('info.region'), value: '—' },
    { label: t('header.rep'), value: '—' },
  ]

  return (
    <>
      <Breadcrumbs
        label={t('title')}
        items={[{ label: t('breadcrumbRoot'), to: '/customers' }, { label: t('title') }]}
      />
      <PageHeader
        title={t('title')}
        description={t('description')}
        actions={
          <Button
            variant="secondary"
            icon={<ArrowLeft size={16} className="rtl:rotate-180" />}
            onClick={() => navigate('/customers')}
          >
            {tc('actions.back')}
          </Button>
        }
      />

      <Card className="mb-4">
        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {fields.map((f) => (
            <div key={f.label}>
              <dt className="text-label text-fg-secondary">{f.label}</dt>
              <dd className="mt-1 text-card-title">{f.value}</dd>
            </div>
          ))}
          <div>
            <dt className="text-label text-fg-secondary">{t('header.status')}</dt>
            <dd className="mt-1">
              <StatusBadge tone="neutral">—</StatusBadge>
            </dd>
          </div>
        </dl>
      </Card>

      <Tabs
        label={t('tabsLabel')}
        value={tab}
        onChange={setTab}
        tabs={TABS.map((id) => ({ id, label: t(`tabs.${id}`) }))}
      />
      <FilterBar filters={TAB_FILTERS.customer360[tab as keyof typeof TAB_FILTERS.customer360]} />

      <TabPanel id={tab}>
        {tab === 'overview' && (
          <>
            <KpiGrid
              cols={3}
              items={[t('kpis.totalSales'), t('kpis.frequency'), t('kpis.lastPurchase')].map((label) => ({ label }))}
            />
            <div className="grid grid-cols-12 gap-4">
              <ChartCard
                className="col-span-12 lg:col-span-6"
                title={t('timeline.title')}
                xLabel={t('timeline.x')}
                yLabel={t('timeline.y')}
              />
              <ChartCard
                className="col-span-12 lg:col-span-6"
                title={t('topProducts.title')}
                xLabel={t('topProducts.x')}
                yLabel={t('topProducts.y')}
              />
            </div>
          </>
        )}

        {tab === 'purchases' && (
          <div className="grid grid-cols-12 gap-4">
            <ChartCard
              className="col-span-12 lg:col-span-6"
              title={t('timeline.title')}
              xLabel={t('timeline.x')}
              yLabel={t('timeline.y')}
            />
            <ChartCard
              className="col-span-12 lg:col-span-6"
              title={t('topProducts.title')}
              xLabel={t('topProducts.x')}
              yLabel={t('topProducts.y')}
            />
            <div className="col-span-12">
              <DataTable
                title={t('history.title')}
                columns={makeColumns(t, 'history.columns', ['date', 'product', 'category', 'quantity', 'amount'], {
                  numeric: ['quantity', 'amount'],
                })}
              />
            </div>
          </div>
        )}

        {tab === 'risk' && (
          <div className="grid grid-cols-12 gap-4">
            <Card title={t('riskCard.title')} large className="col-span-12 lg:col-span-6">
              <dl className="flex flex-col gap-3">
                <div className="flex justify-between">
                  <dt className="text-fg-secondary">{t('riskCard.segment')}</dt>
                  <dd>—</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-fg-secondary">{t('riskCard.churn')}</dt>
                  <dd>—</dd>
                </div>
                <p className="text-caption text-fg-muted">{tc('empty.awaiting')}</p>
              </dl>
            </Card>
            <ChartCard
              className="col-span-12 lg:col-span-6"
              title={t('growth.title')}
              xLabel={t('growth.x')}
              yLabel={t('growth.y')}
            />
          </div>
        )}

        {tab === 'recommendations' && (
          <div className="grid grid-cols-12 gap-4">
            <ChartCard
              className="col-span-12 lg:col-span-6"
              title={t('missing.title')}
              xLabel={t('missing.x')}
              yLabel={t('missing.y')}
            />
            <div className="col-span-12 lg:col-span-6">
              <DataTable
                title={t('recs.title')}
                columns={makeColumns(t, 'recs.columns', ['product', 'strength', 'reason'], { numeric: ['strength'] })}
              />
            </div>
          </div>
        )}

        {tab === 'feedback' && (
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 lg:col-span-8">
              <DataTable
                title={t('feedbackHistory.title')}
                columns={makeColumns(t, 'feedbackHistory.columns', ['date', 'user', 'feedback'])}
              />
            </div>
            <PermissionGuard action="sendFeedback">
              <Card title={t('feedbackSend')} className="col-span-12 lg:col-span-4">
                <FeedbackControls />
              </Card>
            </PermissionGuard>
            {isPreview && <EmptyCard className="col-span-12" title={tc('empty.noCustomer')} />}
          </div>
        )}
      </TabPanel>
    </>
  )
}
