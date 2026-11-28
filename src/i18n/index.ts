import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { readStored } from '../utils/storage'
import type { Language } from '../utils/format'

export const LANGUAGE_KEY = 'rz.language'
export const LANGUAGES: readonly Language[] = ['en', 'ar']

type Bundle = Record<string, unknown>
const files = import.meta.glob<Bundle>('../locales/*/*.json', { eager: true, import: 'default' })
const resources: Record<string, Record<string, Bundle>> = {}
for (const [path, bundle] of Object.entries(files)) {
  const match = path.match(/locales\/(\w+)\/(\w+)\.json$/)
  if (match) (resources[match[1]] ??= {})[match[2]] = bundle
}

/** First load ignores the browser language: English unless the user chose otherwise. */
const initial = readStored<Language>(LANGUAGE_KEY, LANGUAGES, 'en')

void i18n.use(initReactI18next).init({
  lng: initial,
  fallbackLng: 'en',
  defaultNS: 'common',
  ns: Object.keys(resources.en),
  resources,
  interpolation: { escapeValue: false },
})

export default i18n
