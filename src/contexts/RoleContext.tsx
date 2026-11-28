import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { ROLES, type Role } from '../config/roles'

export const ROLE_KEY = 'rz.role'
type RoleValue = { role: Role | null; signIn: (role: Role, remember: boolean) => void; signOut: () => void }
const RoleContext = createContext<RoleValue | null>(null)

const isRole = (value: string | null): value is Role => ROLES.some((r) => r === value)

function readRole(): Role | null {
  try {
    const stored = sessionStorage.getItem(ROLE_KEY) ?? localStorage.getItem(ROLE_KEY)
    return isRole(stored) ? stored : null
  } catch {
    return null
  }
}

/** The role comes from the account that signed in. "Remember me" keeps it across browser restarts. */
export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role | null>(readRole)
  const value = useMemo<RoleValue>(
    () => ({
      role,
      signIn: (next, remember) => {
        try {
          sessionStorage.removeItem(ROLE_KEY)
          localStorage.removeItem(ROLE_KEY)
          ;(remember ? localStorage : sessionStorage).setItem(ROLE_KEY, next)
        } catch {
          /* storage unavailable: the session lasts until the page is closed */
        }
        setRole(next)
      },
      signOut: () => {
        try {
          sessionStorage.removeItem(ROLE_KEY)
          localStorage.removeItem(ROLE_KEY)
        } catch {
          /* nothing to clear */
        }
        setRole(null)
      },
    }),
    [role],
  )
  return <RoleContext.Provider value={value}>{children}</RoleContext.Provider>
}

export function useRole(): RoleValue {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error('useRole must be used inside RoleProvider')
  return ctx
}
