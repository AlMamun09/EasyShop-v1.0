import { useTranslation } from 'react-i18next'
import { Card, CardHeader, CardTitle } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Select } from '@/shared/components/ui/Select'
import { Tabs } from '@/shared/components/ui/Tabs'
import { useThemeStore } from '@/shared/stores/themeStore'
import { useLanguage } from '@/shared/hooks/useLanguage'
import { Shield, Globe, Palette } from 'lucide-react'
import { useState } from 'react'

export function SettingsPage() {
  const { t } = useTranslation()
  const { language, setLanguage } = useLanguage()
  const { theme, setTheme } = useThemeStore()
  const [activeTab, setActiveTab] = useState('general')

  const tabs = [
    { id: 'general', label: 'General' },
    { id: 'appearance', label: t('settings.theme') },
    { id: 'security', label: t('settings.appLock') },
  ]

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold">{t('settings.title')}</h1>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'general' && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Globe size={20} />
              <CardTitle>{t('settings.language')}</CardTitle>
            </div>
          </CardHeader>
          <Select
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'bn' | 'en')}
            options={[
              { value: 'bn', label: 'বাংলা' },
              { value: 'en', label: 'English' },
            ]}
          />
        </Card>
      )}

      {activeTab === 'appearance' && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette size={20} />
              <CardTitle>{t('settings.theme')}</CardTitle>
            </div>
          </CardHeader>
          <div className="flex gap-3">
            <Button
              variant={theme === 'light' ? 'primary' : 'secondary'}
              onClick={() => setTheme('light')}
            >
              {t('settings.light')}
            </Button>
            <Button
              variant={theme === 'dark' ? 'primary' : 'secondary'}
              onClick={() => setTheme('dark')}
            >
              {t('settings.dark')}
            </Button>
            <Button
              variant={theme === 'system' ? 'primary' : 'secondary'}
              onClick={() => setTheme('system')}
            >
              {t('settings.system')}
            </Button>
          </div>
        </Card>
      )}

      {activeTab === 'security' && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield size={20} />
              <CardTitle>{t('settings.appLock')}</CardTitle>
            </div>
          </CardHeader>
          <p className="text-sm text-neutral-500">{t('settings.appLockDescription')}</p>
          <div className="mt-4">
            <Button variant="secondary" disabled>
              Set PIN (Coming Soon)
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
