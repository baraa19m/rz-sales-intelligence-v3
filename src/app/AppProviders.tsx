import type { ReactNode } from 'react'
import { ToastProvider } from '../components/feedback/Toast'
import { LanguageProvider } from '../contexts/LanguageContext'
import { RoleProvider } from '../contexts/RoleContext'
import { ThemeProvider } from '../contexts/ThemeContext'

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <RoleProvider>
          <ToastProvider>{children}</ToastProvider>
        </RoleProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}
