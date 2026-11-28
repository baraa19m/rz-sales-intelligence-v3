import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../components/common/PageHeader'
import { TabPanel, Tabs, useUrlTab } from '../../components/common/Tabs'
import { AuditTab, MappingsTab, MslTab, ScheduleTab, SettingsTab, UsersTab } from './AdminTabs'
import { DataManagementTab } from './DataManagementTab'

const TABS = ['users', 'mappings', 'msl', 'settings', 'schedule', 'audit', 'data'] as const

export function AdminPage() {
  const { t } = useTranslation('admin')
  const { t: tc } = useTranslation()
  const [tab, setTab] = useUrlTab(TABS)
  return (
    <>
      <PageHeader title={tc('nav:admin')} description={t('description')} />
      <Tabs
        label={t('tabsLabel')}
        value={tab}
        onChange={setTab}
        tabs={TABS.map((id) => ({ id, label: t(`tabs.${id}`) }))}
      />
      <TabPanel id={tab}>
        {tab === 'users' && <UsersTab />}
        {tab === 'mappings' && <MappingsTab />}
        {tab === 'msl' && <MslTab />}
        {tab === 'settings' && <SettingsTab />}
        {tab === 'schedule' && <ScheduleTab />}
        {tab === 'audit' && <AuditTab />}
        {tab === 'data' && <DataManagementTab />}
      </TabPanel>
    </>
  )
}
