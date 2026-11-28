export type Language = 'en' | 'ar'

/** Digits follow the language through Intl; never converted by hand. */
export const LOCALES: Record<Language, string> = { en: 'en-US', ar: 'ar-JO-u-nu-arab' }
const DATE_LOCALES: Record<Language, string> = { en: 'en-GB', ar: 'ar-JO-u-nu-arab' }

export function makeFormatters(language: Language) {
  const locale = LOCALES[language]
  return {
    number: (value: number) => new Intl.NumberFormat(locale).format(value),
    currency: (value: number, withFils = false) =>
      new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: 'JOD',
        minimumFractionDigits: withFils ? 3 : 0,
        maximumFractionDigits: withFils ? 3 : 0,
      }).format(value),
    percent: (value: number) =>
      new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 }).format(value),
    date: (value: Date) =>
      new Intl.DateTimeFormat(DATE_LOCALES[language], { day: '2-digit', month: '2-digit', year: 'numeric' }).format(
        value,
      ),
  }
}
export type Formatters = ReturnType<typeof makeFormatters>
