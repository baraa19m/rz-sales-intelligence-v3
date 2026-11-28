import {
  BrainCircuit,
  LayoutDashboard,
  Package,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { PageKey } from './permissions'

export type NavItem = { page: PageKey; path: string; labelKey: string; icon: LucideIcon }

/** Sidebar order: Executive, Sales, Customers, Opportunities, Products, Models, Admin */
export const NAV_ITEMS: readonly NavItem[] = [
  { page: 'executive', path: '/executive', labelKey: 'nav:executive', icon: LayoutDashboard },
  { page: 'sales', path: '/sales', labelKey: 'nav:sales', icon: TrendingUp },
  { page: 'customers', path: '/customers', labelKey: 'nav:customers', icon: Users },
  { page: 'opportunities', path: '/opportunities', labelKey: 'nav:opportunities', icon: Target },
  { page: 'products', path: '/products', labelKey: 'nav:products', icon: Package },
  { page: 'models', path: '/models', labelKey: 'nav:models', icon: BrainCircuit },
  { page: 'admin', path: '/admin', labelKey: 'nav:admin', icon: ShieldCheck },
]

export const pagePath = (page: PageKey): string => NAV_ITEMS.find((n) => n.page === page)?.path ?? '/executive'
