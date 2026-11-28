import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import type { Action, PageKey } from '../../config/permissions'
import { useRole } from '../../contexts/RoleContext'
import { usePermission } from '../../hooks/usePermission'

/** Hides content the current role may never use. The only place action permissions are checked. */
export function PermissionGuard({ action, children }: { action: Action; children: ReactNode }) {
  const { can } = usePermission()
  return can(action) ? <>{children}</> : null
}

/** Sends users without page access to 403. */
export function ProtectedRoute({ page, children }: { page: PageKey; children: ReactNode }) {
  const { canAccess } = usePermission()
  return canAccess(page) ? <>{children}</> : <Navigate to="/403" replace />
}

/** Everything except Login needs a signed-in account. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { role } = useRole()
  return role ? <>{children}</> : <Navigate to="/login" replace />
}
