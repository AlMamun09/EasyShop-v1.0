import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppLayout } from '@/shared/layout/AppLayout'
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage'
import { ProductListPage } from '@/features/inventory/pages/ProductListPage'
import { SettingsPage } from '@/features/settings/pages/SettingsPage'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'sales', element: <div className="p-8 text-center text-neutral-500">Sales — Coming Soon</div> },
      { path: 'inventory', element: <ProductListPage /> },
      { path: 'customers', element: <div className="p-8 text-center text-neutral-500">Customers — Coming Soon</div> },
      { path: 'suppliers', element: <div className="p-8 text-center text-neutral-500">Suppliers — Coming Soon</div> },
      { path: 'accounting', element: <div className="p-8 text-center text-neutral-500">Accounting — Coming Soon</div> },
      { path: 'employees', element: <div className="p-8 text-center text-neutral-500">Employees — Coming Soon</div> },
      { path: 'reports', element: <div className="p-8 text-center text-neutral-500">Reports — Coming Soon</div> },
      { path: 'settings', element: <SettingsPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
