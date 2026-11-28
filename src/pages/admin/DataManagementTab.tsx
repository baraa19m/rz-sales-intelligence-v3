import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { FileUpload } from '../../components/common/FileUpload'
import { SelectInput } from '../../components/common/Fields'
import { KpiGrid } from '../../components/common/KPICard'
import { ProgressIndicator } from '../../components/common/ProgressIndicator'
import { Stepper } from '../../components/common/Stepper'
import { Tooltip } from '../../components/common/Tooltip'
import { EmptyCard } from '../../components/feedback/EmptyCard'
import { makeColumns } from '../../components/tables/columns'
import { DataTable } from '../../components/tables/DataTable'

const STEPS = ['select', 'map', 'preview', 'validate', 'confirm'] as const
const MAP_FIELDS = [
  'customerCode',
  'date',
  'rzNumber',
  'quantity',
  'amount',
  'region',
  'sector',
  'channel',
  'rep',
] as const
type StepId = (typeof STEPS)[number]

/** Only the metadata of the locally selected file is real. Steps 2 to 5 show their layout with disabled actions. */
export function DataManagementTab() {
  const { t } = useTranslation('admin')
  const { t: tc } = useTranslation()
  const [step, setStep] = useState<StepId>('select')
  const [file, setFile] = useState<File | null>(null)
  const index = STEPS.indexOf(step)
  const needsData = tc('disabled.needsData')

  return (
    <>
      <Stepper
        label={t('data.stepperLabel')}
        current={step}
        onSelect={(id) => setStep(id as StepId)}
        steps={STEPS.map((id) => ({ id, label: t(`data.steps.${id}`) }))}
      />

      <div className="flex flex-col gap-4">
        {step === 'select' && (
          <>
            <Card>
              <FileUpload file={file} onChange={setFile} />
            </Card>
            <DataTable
              title={t('data.history.title')}
              columns={makeColumns(t, 'data.history.columns', ['file', 'size', 'type', 'date', 'status'])}
            />
          </>
        )}

        {step === 'map' && (
          <Card title={t('data.map.title')} large>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {MAP_FIELDS.map((f) => (
                <SelectInput key={f} label={t(`data.map.fields.${f}`)} hint={t('data.map.source')} disabled>
                  <option>{tc('empty.awaiting')}</option>
                </SelectInput>
              ))}
            </div>
          </Card>
        )}

        {step === 'preview' && (
          <DataTable
            title={t('data.preview.title')}
            columns={makeColumns(t, 'data.history.columns', ['file', 'size', 'type'])}
          />
        )}

        {step === 'validate' && (
          <>
            <KpiGrid
              items={(['rows', 'valid', 'warnings', 'errors'] as const).map((k) => ({
                label: t(`data.validate.${k}`),
              }))}
            />
            <EmptyCard title={t('data.validate.quality')} />
          </>
        )}

        {step === 'confirm' && (
          <Card title={t('data.confirm.title')} large>
            <div className="flex flex-col gap-4">
              <p className="text-body text-fg-secondary">
                {t('data.confirm.status')}: {t('data.confirm.notStarted')}
              </p>
              <ProgressIndicator label={t('data.confirm.progress')} />
              <div>
                <Tooltip text={needsData}>
                  <Button disabled>{t('data.confirm.action')}</Button>
                </Tooltip>
              </div>
            </div>
          </Card>
        )}

        <div className="flex justify-between">
          <Button variant="secondary" disabled={index === 0} onClick={() => setStep(STEPS[index - 1])}>
            {t('data.back')}
          </Button>
          <Button variant="secondary" disabled={index === STEPS.length - 1} onClick={() => setStep(STEPS[index + 1])}>
            {t('data.next')}
          </Button>
        </div>
      </div>
    </>
  )
}
