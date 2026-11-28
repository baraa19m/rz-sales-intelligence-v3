import { useRole } from '../contexts/RoleContext'
import { can, canAccess, type Action, type PageKey } from '../config/permissions'

export function usePermission() {
  const { role } = useRole()
  return {
    role,
    can: (action: Action) => (role ? can(role, action) : false),
    canAccess: (page: PageKey) => (role ? canAccess(role, page) : false),
  }
}
