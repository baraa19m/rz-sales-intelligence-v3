import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { readStored, writeStored } from '../utils/storage'

export type Theme = 'light' | 'dark'
const THEMES: readonly Theme[] = ['light', 'dark']
const KEY = 'rz.theme'

type ThemeValue = { theme: Theme; toggleTheme: () => void }
const ThemeContext = createContext<ThemeValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => readStored(KEY, THEMES, 'light'))
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    writeStored(KEY, theme)
  }, [theme])
  const value = useMemo(
    () => ({ theme, toggleTheme: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')) }),
    [theme],
  )
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}
