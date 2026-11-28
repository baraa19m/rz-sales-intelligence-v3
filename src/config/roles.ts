export const ROLES = ['admin', 'executive', 'manager', 'rep', 'analyst'] as const
export type Role = (typeof ROLES)[number]
