import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import i18n, { LANGUAGES, LANGUAGE_KEY } from '../i18n'
import { readStored, writeStored } from '../utils/storage'
import type { Language } from '../utils/format'

type LanguageValue = { language: Language; dir: 'ltr' | 'rtl'; toggleLanguage: () => void }
const LanguageContext = createContext<LanguageValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => readStored(LANGUAGE_KEY, LANGUAGES, 'en'))
  const dir: 'ltr' | 'rtl' = language === 'ar' ? 'rtl' : 'ltr'
  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = dir
    writeStored(LANGUAGE_KEY, language)
    void i18n.changeLanguage(language)
  }, [language, dir])
  const value = useMemo(
    () => ({ language, dir, toggleLanguage: () => setLanguage((l) => (l === 'en' ? 'ar' : 'en')) }),
    [language, dir],
  )
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage(): LanguageValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
