import type { Role } from './roles'

export type PageKey =
  'executive' | 'sales' | 'customers' | 'customer360' | 'opportunities' | 'products' | 'models' | 'admin'

/** Page access matrix (UI-level only, not security). */
export const PAGE_ACCESS: Record<PageKey, readonly Role[]> = {
  executive: ['admin', 'executive', 'manager'],
  sales: ['admin', 'manager'],
  customers: ['admin', 'manager', 'rep'],
  customer360: ['admin', 'manager', 'rep'],
  opportunities: ['admin', 'rep'],
  products: ['admin', 'manager', 'analyst'],
  models: ['admin', 'executive', 'analyst'],
  admin: ['admin'],
}

export type Action = 'export' | 'sendFeedback' | 'manageUsers' | 'editSettings' | 'uploadData' | 'viewAudit'

export const ACTION_ACCESS: Record<Action, readonly Role[]> = {
  export: ['admin', 'executive', 'manager', 'analyst'],
  sendFeedback: ['admin', 'manager', 'rep'],
  manageUsers: ['admin'],
  editSettings: ['admin'],
  uploadData: ['admin'],
  viewAudit: ['admin'],
}

export const HOME_PAGE: Record<Role, PageKey> = {
  admin: 'executive',
  executive: 'executive',
  manager: 'sales',
  rep: 'opportunities',
  analyst: 'products',
}

export const canAccess = (role: Role, page: PageKey): boolean => PAGE_ACCESS[page].includes(role)
export const can = (role: Role, action: Action): boolean => ACTION_ACCESS[action].includes(role)
