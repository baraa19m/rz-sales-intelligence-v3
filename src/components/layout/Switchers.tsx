import { Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../../contexts/LanguageContext'
import { useTheme } from '../../contexts/ThemeContext'
import { IconButton } from '../common/IconButton'

/** Text button showing the language you will switch to. */
export function LanguageSwitcher() {
  const { t } = useTranslation()
  const { language, toggleLanguage } = useLanguage()
  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={language === 'en' ? t('switchers.toArabic') : t('switchers.toEnglish')}
      className="inline-flex h-10 min-w-10 items-center justify-center rounded-control px-2 text-body font-bold text-fg-secondary transition-colors duration-fast hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg [@media(pointer:coarse)]:h-11"
    >
      {t('switchers.languageButton')}
    </button>
  )
}

export function ThemeSwitcher() {
  const { t } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  return (
    <IconButton label={theme === 'light' ? t('switchers.toDark') : t('switchers.toLight')} onClick={toggleTheme}>
      {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
    </IconButton>
  )
}
