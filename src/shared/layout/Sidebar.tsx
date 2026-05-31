import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  LayoutDashboard, ShoppingCart, Package, Users, Truck,
  Receipt, UsersRound, BarChart3, Settings, X,
} from 'lucide-react'

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, labelKey: 'nav.dashboard', path: '/' },
  { id: 'sales', icon: ShoppingCart, labelKey: 'nav.sales', path: '/sales' },
  { id: 'inventory', icon: Package, labelKey: 'nav.inventory', path: '/inventory' },
  { id: 'customers', icon: Users, labelKey: 'nav.customers', path: '/customers' },
  { id: 'suppliers', icon: Truck, labelKey: 'nav.suppliers', path: '/suppliers' },
  { id: 'accounting', icon: Receipt, labelKey: 'nav.accounting', path: '/accounting' },
  { id: 'employees', icon: UsersRound, labelKey: 'nav.employees', path: '/employees' },
  { id: 'reports', icon: BarChart3, labelKey: 'nav.reports', path: '/reports' },
  { id: 'settings', icon: Settings, labelKey: 'nav.settings', path: '/settings' },
]

export function Sidebar({ open, onClose }: SidebarProps) {
  const { t } = useTranslation()

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`
          fixed left-0 top-0 z-40 h-full w-64 border-r border-neutral-200 bg-white
          transition-transform duration-200 dark:border-neutral-800 dark:bg-neutral-950
          md:translate-x-0 md:static md:z-auto
          ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex h-16 items-center justify-between border-b border-neutral-200 px-4 dark:border-neutral-800">
          <h1 className="text-lg font-bold text-brand-800 dark:text-brand-500">
            {t('app.name')}
          </h1>
          <button onClick={onClose} className="rounded-lg p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 md:hidden cursor-pointer">
            <X size={20} />
          </button>
        </div>
        <nav className="flex flex-col gap-1 p-3">
          {navItems.map(({ id, icon: Icon, labelKey, path }) => (
            <NavLink
              key={id}
              to={path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brand-50 text-brand-800 dark:bg-brand-900/30 dark:text-brand-400'
                    : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'
                }`
              }
            >
              <Icon size={20} />
              <span>{t(labelKey)}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  )
}
