import { useMemo } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { makeFormatters } from '../utils/format'

export function useFormat() {
  const { language } = useLanguage()
  return useMemo(() => makeFormatters(language), [language])
}
