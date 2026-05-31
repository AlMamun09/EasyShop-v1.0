import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ShoppingCart, Package, Users, Settings } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const navItems = [
  { id: 'dashboard', icon: LayoutDashboard, labelKey: 'nav.dashboard', path: '/' },
  { id: 'sales', icon: ShoppingCart, labelKey: 'nav.sales', path: '/sales' },
  { id: 'inventory', icon: Package, labelKey: 'nav.inventory', path: '/inventory' },
  { id: 'customers', icon: Users, labelKey: 'nav.customers', path: '/customers' },
  { id: 'settings', icon: Settings, labelKey: 'nav.settings', path: '/settings' },
]

export function BottomNav() {
  const { t } = useTranslation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950 md:hidden">
      <div className="flex items-center justify-around">
        {navItems.map(({ id, icon: Icon, labelKey, path }) => (
          <NavLink
            key={id}
            to={path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-2 text-xs font-medium transition-colors min-h-[56px] justify-center ${
                isActive
                  ? 'text-brand-700 dark:text-brand-500'
                  : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
              }`
            }
          >
            <Icon size={22} />
            <span>{t(labelKey)}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
