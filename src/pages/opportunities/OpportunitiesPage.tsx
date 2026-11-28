import { useTranslation } from 'react-i18next'
import { ChartCard } from '../../components/charts/ChartCard'
import { ActionBadge, RiskBadge } from '../../components/common/Badges'
import { Card } from '../../components/common/Card'
import { ExportButton } from '../../components/common/ExportButton'
import { FeedbackControls } from '../../components/common/FeedbackControls'
import { SelectInput } from '../../components/common/Fields'
import { KpiGrid } from '../../components/common/KPICard'
import { PageHeader } from '../../components/common/PageHeader'
import { TabPanel, Tabs, useUrlTab } from '../../components/common/Tabs'
import { EmptyCard } from '../../components/feedback/EmptyCard'
import { FilterBar } from '../../components/filters/FilterBar'
import { makeColumns } from '../../components/tables/columns'
import { DataTable } from '../../components/tables/DataTable'
import { TAB_FILTERS } from '../../config/filters'
import type { ActionType, RiskBand } from '../../types'

const TABS = ['weekly', 'cross', 'growth'] as const
const ACTIONS: ActionType[] = ['retain', 'winBack', 'crossSell', 'grow']

export function OpportunitiesPage() {
  const { t } = useTranslation('opportunities')
  const { t: tc } = useTranslation()
  const [tab, setTab] = useUrlTab(TABS)

  const weeklyColumns = makeColumns(
    t,
    'weekly.columns',
    ['rank', 'customer', 'type', 'priority', 'value', 'reason', 'feedback'],
    {
      numeric: ['rank', 'value'],
      render: {
        type: (r) => <ActionBadge value={r.type as ActionType} />,
        priority: (r) => <RiskBadge value={r.priority as RiskBand} />,
        feedback: () => <FeedbackControls />,
      },
    },
  )
  const crossColumns = makeColumns(t, 'cross.columns', ['rank', 'product', 'association', 'value', 'reason'], {
    numeric: ['rank', 'association', 'value'],
  })
  const growthColumns = makeColumns(t, 'growth.columns', ['rank', 'customer', 'current', 'peer', 'gap', 'potential'], {
    numeric: ['rank', 'current', 'peer', 'gap', 'potential'],
  })

  return (
    <>
      <PageHeader title={tc('nav:opportunities')} description={t('description')} actions={<ExportButton />} />
      <Tabs
        label={t('tabsLabel')}
        value={tab}
        onChange={setTab}
        tabs={TABS.map((id) => ({ id, label: t(`tabs.${id}`) }))}
      />
      <FilterBar filters={TAB_FILTERS.opportunities[tab as keyof typeof TAB_FILTERS.opportunities]} />

      <TabPanel id={tab}>
        {tab === 'weekly' && (
          <>
            <KpiGrid items={ACTIONS.map((a) => ({ label: tc(`badges.action.${a}`), unit: t('unit') }))} />
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 lg:col-span-8">
                <DataTable title={t('weekly.title')} columns={weeklyColumns} />
              </div>
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-4">
                <EmptyCard title={t('weekly.explanation')} />
                <Card title={tc('feedback.title')}>
                  <FeedbackControls />
                </Card>
              </div>
            </div>
          </>
        )}

        {tab === 'cross' && (
          <>
            <Card className="mb-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectInput label={t('cross.customer')} disabled value="">
                  <option value="">{tc('empty.awaiting')}</option>
                </SelectInput>
                <SelectInput label={t('cross.product')} disabled value="">
                  <option value="">{tc('empty.awaiting')}</option>
                </SelectInput>
              </div>
            </Card>
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12">
                <DataTable title={t('cross.title')} columns={crossColumns} />
              </div>
              <ChartCard
                className="col-span-12 lg:col-span-8"
                title={t('cross.chartTitle')}
                xLabel={t('cross.x')}
                yLabel={t('cross.y')}
              />
              <Card title={t('cross.explanation')} large className="col-span-12 lg:col-span-4">
                <dl className="flex flex-col gap-3">
                  {(['msl', 'peer', 'rules'] as const).map((k) => (
                    <div key={k} className="flex justify-between">
                      <dt className="text-fg-secondary">{t(`cross.${k}`)}</dt>
                      <dd>—</dd>
                    </div>
                  ))}
                  <p className="text-caption text-fg-muted">{tc('empty.awaiting')}</p>
                </dl>
              </Card>
            </div>
          </>
        )}

        {tab === 'growth' && (
          <>
            <KpiGrid
              cols={3}
              items={(['customers', 'value', 'gap'] as const).map((k) => ({ label: t(`growth.kpis.${k}`) }))}
            />
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12">
                <DataTable title={t('growth.tableTitle')} columns={growthColumns} />
              </div>
              <ChartCard
                className="col-span-12 lg:col-span-6"
                title={t('growth.chartTitle')}
                xLabel={t('growth.x')}
                yLabel={t('growth.y')}
              />
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-6">
                <EmptyCard title={t('growth.missing')} />
                <EmptyCard title={t('growth.indicators')} />
              </div>
            </div>
          </>
        )}
      </TabPanel>
    </>
  )
}
