import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PermissionGuard } from '../../components/access/PermissionGuard'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { SelectInput, TextField } from '../../components/common/Fields'
import { Tooltip } from '../../components/common/Tooltip'
import { FormModal } from '../../components/overlays/FormModal'
import { makeColumns } from '../../components/tables/columns'
import { DataTable } from '../../components/tables/DataTable'
import { ROLES } from '../../config/roles'

const AWAITING = 'empty.awaiting'

function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button icon={<Plus size={16} />} onClick={onClick}>
      {label}
    </Button>
  )
}

export function UsersTab() {
  const { t } = useTranslation('admin')
  const { t: tc } = useTranslation()
  const [open, setOpen] = useState(false)
  const columns = makeColumns(t, 'users.columns', ['name', 'email', 'role', 'status', 'lastSignIn'])
  return (
    <>
      <DataTable
        title={t('users.title')}
        columns={columns}
        actions={
          <PermissionGuard action="manageUsers">
            <AddButton label={t('users.add')} onClick={() => setOpen(true)} />
          </PermissionGuard>
        }
      />
      <FormModal open={open} onClose={() => setOpen(false)} title={t('users.modal.title')}>
        <TextField id="user-name" label={t('users.modal.name')} />
        <TextField id="user-email" type="email" label={t('users.modal.email')} />
        <SelectInput label={t('users.modal.role')}>
          {ROLES.map((r) => (
            <option key={r} value={r}>
              {tc(`roles.${r}`)}
            </option>
          ))}
        </SelectInput>
        <SelectInput label={t('users.modal.status')}>
          <option>{t('users.modal.active')}</option>
          <option>{t('users.modal.inactive')}</option>
        </SelectInput>
      </FormModal>
    </>
  )
}

const MAPPING_TYPES = ['segment', 'rep', 'channel', 'region'] as const
export function MappingsTab() {
  const { t } = useTranslation('admin')
  const [open, setOpen] = useState(false)
  const columns = makeColumns(t, 'mappings.columns', ['source', 'target'])
  return (
    <>
      <div className="mb-4 max-w-xs">
        <SelectInput label={t('mappings.type')}>
          {MAPPING_TYPES.map((m) => (
            <option key={m} value={m}>
              {t(`mappings.types.${m}`)}
            </option>
          ))}
        </SelectInput>
      </div>
      <DataTable
        title={t('mappings.title')}
        columns={columns}
        actions={
          <PermissionGuard action="editSettings">
            <AddButton label={t('mappings.add')} onClick={() => setOpen(true)} />
          </PermissionGuard>
        }
      />
      <FormModal open={open} onClose={() => setOpen(false)} title={t('mappings.modal.title')}>
        <TextField id="map-source" label={t('mappings.modal.source')} />
        <TextField id="map-target" label={t('mappings.modal.target')} />
      </FormModal>
    </>
  )
}

export function MslTab() {
  const { t } = useTranslation('admin')
  const [open, setOpen] = useState(false)
  const columns = makeColumns(t, 'msl.columns', ['sector', 'category', 'product'])
  return (
    <>
      <DataTable
        title={t('msl.title')}
        columns={columns}
        actions={
          <PermissionGuard action="editSettings">
            <AddButton label={t('msl.add')} onClick={() => setOpen(true)} />
          </PermissionGuard>
        }
      />
      <FormModal open={open} onClose={() => setOpen(false)} title={t('msl.modal.title')}>
        <TextField id="msl-sector" label={t('msl.modal.sector')} />
        <TextField id="msl-category" label={t('msl.modal.category')} />
        <TextField id="msl-product" label={t('msl.modal.product')} />
      </FormModal>
    </>
  )
}

export function SettingsTab() {
  const { t } = useTranslation('admin')
  const { t: tc } = useTranslation()
  return (
    <div className="grid grid-cols-12 gap-4">
      <Card title={t('settings.system')} large className="col-span-12 lg:col-span-6">
        <div className="flex flex-col gap-4">
          <SelectInput label={t('settings.defaultLanguage')} disabled>
            <option>{tc(AWAITING)}</option>
          </SelectInput>
          <SelectInput label={t('settings.dateFormat')} disabled>
            <option>{tc(AWAITING)}</option>
          </SelectInput>
        </div>
      </Card>
      <Card title={t('settings.thresholds')} large className="col-span-12 lg:col-span-6">
        <div className="flex flex-col gap-4">
          {(['churn', 'decline', 'inactivity'] as const).map((k) => (
            <TextField key={k} id={`th-${k}`} label={t(`settings.${k}`)} disabled placeholder="—" />
          ))}
        </div>
      </Card>
      <div className="col-span-12 flex justify-end">
        <Tooltip text={tc('disabled.needsData')}>
          <Button disabled>{tc('actions.save')}</Button>
        </Tooltip>
      </div>
    </div>
  )
}

export function ScheduleTab() {
  const { t } = useTranslation('admin')
  const { t: tc } = useTranslation()
  return (
    <Card title={t('schedule.title')} large>
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectInput label={t('schedule.frequency')} disabled>
          <option>{t('schedule.daily')}</option>
          <option>{t('schedule.weekly')}</option>
          <option>{t('schedule.monthly')}</option>
        </SelectInput>
        <TextField id="sched-time" type="time" label={t('schedule.time')} disabled />
      </div>
      <dl className="mt-4 grid gap-2 sm:grid-cols-2">
        <div>
          <dt className="text-label text-fg-secondary">{t('schedule.lastRun')}</dt>
          <dd>—</dd>
        </div>
        <div>
          <dt className="text-label text-fg-secondary">{t('schedule.nextRun')}</dt>
          <dd>—</dd>
        </div>
      </dl>
      <div className="mt-4 flex justify-end">
        <Tooltip text={tc('disabled.needsData')}>
          <Button disabled>{tc('actions.save')}</Button>
        </Tooltip>
      </div>
    </Card>
  )
}

export function AuditTab() {
  const { t } = useTranslation('admin')
  return (
    <PermissionGuard action="viewAudit">
      <DataTable
        title={t('audit.title')}
        columns={makeColumns(t, 'audit.columns', ['time', 'user', 'action', 'target', 'result'])}
      />
    </PermissionGuard>
  )
}
