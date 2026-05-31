import { useTranslation } from 'react-i18next'
import { Card, CardTitle } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Badge } from '@/shared/components/ui/Badge'
import { ShoppingCart, Package, DollarSign, AlertTriangle, TrendingUp } from 'lucide-react'

export function DashboardPage() {
  const { t } = useTranslation()

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card className="flex items-center gap-3">
          <div className="rounded-lg bg-brand-100 p-3 dark:bg-brand-900/30">
            <DollarSign className="size-6 text-brand-700 dark:text-brand-400" />
          </div>
          <div>
            <p className="text-sm text-neutral-500">{t('dashboard.todaysSales')}</p>
            <p className="text-2xl font-bold">৳ 0</p>
          </div>
        </Card>

        <Card className="flex items-center gap-3">
          <div className="rounded-lg bg-amber-100 p-3 dark:bg-amber-900/30">
            <TrendingUp className="size-6 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <p className="text-sm text-neutral-500">{t('dashboard.totalDue')}</p>
            <p className="text-2xl font-bold">৳ 0</p>
          </div>
        </Card>

        <Card className="flex items-center gap-3">
          <div className="rounded-lg bg-red-100 p-3 dark:bg-red-900/30">
            <AlertTriangle className="size-6 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <p className="text-sm text-neutral-500">{t('dashboard.lowStock')}</p>
            <p className="text-2xl font-bold">0</p>
            <Badge variant="warning" className="mt-1">No alerts</Badge>
          </div>
        </Card>

        <Card className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900/30">
            <Package className="size-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-sm text-neutral-500">Products</p>
            <p className="text-2xl font-bold">0</p>
          </div>
        </Card>
      </div>

      <Card>
        <CardTitle>{t('dashboard.newSale')}</CardTitle>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="primary">
            <ShoppingCart size={18} />
            {t('dashboard.newSale')}
          </Button>
          <Button variant="secondary">
            <Package size={18} />
            {t('dashboard.addStock')}
          </Button>
          <Button variant="secondary">
            <DollarSign size={18} />
            {t('dashboard.collectPayment')}
          </Button>
        </div>
      </Card>

      <Card>
        <CardTitle>Sales Trend (Last 7 Days)</CardTitle>
        <div className="mt-4 flex h-48 items-center justify-center rounded-lg border-2 border-dashed border-neutral-200 dark:border-neutral-700">
          <p className="text-neutral-400">{t('dashboard.noData')}</p>
        </div>
      </Card>
    </div>
  )
}
