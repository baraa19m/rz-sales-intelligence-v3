import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChartCard } from '../../components/charts/ChartCard'
import { Button } from '../../components/common/Button'
import { ExportButton } from '../../components/common/ExportButton'
import { KpiGrid } from '../../components/common/KPICard'
import { PageHeader } from '../../components/common/PageHeader'
import { Tooltip } from '../../components/common/Tooltip'
import { EmptyCard } from '../../components/feedback/EmptyCard'
import { FilterBar } from '../../components/filters/FilterBar'
import { Drawer } from '../../components/overlays/Drawer'
import { makeColumns } from '../../components/tables/columns'
import { DataTable } from '../../components/tables/DataTable'
import { PAGE_FILTERS } from '../../config/filters'

const KPIS = [
  { key: 'products', unit: 'count' },
  { key: 'sales', unit: 'currency' },
  { key: 'returnRate', unit: 'percent' },
  { key: 'slow', unit: 'count' },
] as const
const DETAIL_FIELDS = ['rzNumber', 'name', 'category', 'brand', 'abc', 'xyz', 'sales', 'returnRate'] as const

export function ProductsPage() {
  const { t } = useTranslation('products')
  const { t: tc } = useTranslation()
  const [drawer, setDrawer] = useState(false)

  const columns = makeColumns(
    t,
    'table.columns',
    ['rzNumber', 'name', 'category', 'brand', 'abc', 'xyz', 'sales', 'returnRate'],
    { numeric: ['sales', 'returnRate'] },
  )

  return (
    <>
      <PageHeader title={tc('nav:products')} description={t('description')} actions={<ExportButton />} />
      <FilterBar filters={PAGE_FILTERS.products} />
      <KpiGrid items={KPIS.map((k) => ({ label: t(`kpis.${k.key}`), unit: t(`units.${k.unit}`) }))} />

      <div className="grid grid-cols-12 gap-4">
        <ChartCard
          className="col-span-12 lg:col-span-6"
          title={t('abcxyz.title')}
          xLabel={t('abcxyz.x')}
          yLabel={t('abcxyz.y')}
        />
        <ChartCard
          className="col-span-12 lg:col-span-6"
          title={t('trend.title')}
          xLabel={t('trend.x')}
          yLabel={t('trend.y')}
        />
        <ChartCard
          className="col-span-12 lg:col-span-4"
          title={t('returns.title')}
          xLabel={t('returns.x')}
          yLabel={t('returns.y')}
        />
        <ChartCard
          className="col-span-12 lg:col-span-4"
          title={t('brand.title')}
          xLabel={t('brand.x')}
          yLabel={t('brand.y')}
        />
        <EmptyCard className="col-span-12 lg:col-span-4" title={t('slow.title')} />
        <div className="col-span-12">
          <DataTable
            title={t('table.title')}
            columns={columns}
            onRowClick={() => setDrawer(true)}
            actions={
              <Button variant="ghost" onClick={() => setDrawer(true)}>
                {t('drawer.preview')}
              </Button>
            }
          />
        </div>
      </div>

      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
        title={t('drawer.title')}
        footer={
          <>
            <Tooltip text={tc('disabled.needsData')}>
              <Button variant="secondary" disabled>
                {tc('actions.download')}
              </Button>
            </Tooltip>
            <Tooltip text={tc('disabled.needsData')}>
              <Button disabled>{tc('actions.save')}</Button>
            </Tooltip>
          </>
        }
      >
        <p className="mb-4 text-body text-fg-secondary">{t('drawer.empty')}</p>
        <dl className="flex flex-col gap-3">
          {DETAIL_FIELDS.map((f) => (
            <div key={f} className="flex justify-between border-b border-line pb-2">
              <dt className="text-fg-secondary">{t(`table.columns.${f}`)}</dt>
              <dd>—</dd>
            </div>
          ))}
        </dl>
      </Drawer>
    </>
  )
}
