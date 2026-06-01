import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Card } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Badge } from '@/shared/components/ui/Badge'
import {
  ShoppingCart, Package, DollarSign, AlertTriangle,
  TrendingUp, Cloud, Clock, Plus, ArrowRight, Users,
} from 'lucide-react'
import { productRepository } from '@/data/repositories/productRepository'
import type { Product } from '@/domain/types'

function formatBangladeshiDate(): string {
  const now = new Date()
  const day = now.toLocaleDateString('bn-BD', { weekday: 'long' })
  const date = now.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })
  return `${day}, ${date}`
}

export function DashboardPage() {
  const { t, i18n } = useTranslation()
  const isBn = i18n.language === 'bn'
  const dateString = isBn
    ? formatBangladeshiDate()
    : new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  const [lowStockCount, setLowStockCount] = useState(0)
  const [productCount, setProductCount] = useState(0)
  const [lowStockProducts, setLowStockProducts] = useState<Product[]>([])

  useEffect(() => {
    productRepository.getLowStock(1).then((items) => {
      setLowStockCount(items.length)
      setLowStockProducts(items)
    })
    productRepository.getAll(1).then((items) => setProductCount(items.length))
  }, [])

  const kpiCards = [
    {
      label: t('dashboard.todaysSales'),
      value: '৳ ০',
      icon: DollarSign,
      bg: 'bg-emerald-50 dark:bg-emerald-950/40',
      iconBg: 'bg-emerald-100 dark:bg-emerald-900/50',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      trend: '+০% আজ',
      trendColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: t('dashboard.totalDue'),
      value: '৳ ০',
      icon: TrendingUp,
      bg: 'bg-amber-50 dark:bg-amber-950/40',
      iconBg: 'bg-amber-100 dark:bg-amber-900/50',
      iconColor: 'text-amber-600 dark:text-amber-400',
      trend: '০ গ্রাহক',
      trendColor: 'text-neutral-500',
    },
    {
      label: t('dashboard.lowStock'),
      value: lowStockCount.toString(),
      icon: AlertTriangle,
      bg: 'bg-rose-50 dark:bg-rose-950/40',
      iconBg: 'bg-rose-100 dark:bg-rose-900/50',
      iconColor: 'text-rose-600 dark:text-rose-400',
      badge: lowStockCount === 0
        ? { label: 'কোনো সতর্কতা নেই', variant: 'success' as const }
        : { label: `${lowStockCount}টি পণ্য`, variant: 'danger' as const },
    },
    {
      label: 'মোট পণ্য',
      value: productCount.toString(),
      icon: Package,
      bg: 'bg-sky-50 dark:bg-sky-950/40',
      iconBg: 'bg-sky-100 dark:bg-sky-900/50',
      iconColor: 'text-sky-600 dark:text-sky-400',
      badge: productCount === 0
        ? { label: 'প্রথম পণ্য যোগ করুন', variant: 'info' as const }
        : { label: `মোট ${productCount}টি`, variant: 'success' as const },
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            {isBn ? 'শুভ সকাল, মালিক!' : 'Good Morning, Owner!'}
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-500">
            <Clock size={14} />
            {dateString}
          </p>
        </div>
        <div className="mt-3 sm:mt-0">
          <Button variant="primary" size="lg" className="w-full sm:w-auto gap-2 shadow-md shadow-brand-900/10">
            <Plus size={20} />
            {isBn ? 'নতুন বিক্রয়' : 'New Sale'}
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpiCards.map((card, i) => {
          const Icon = card.icon
          return (
            <Card
              key={i}
              padding="md"
              className="group cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between">
                <div className={`rounded-xl p-2.5 ${card.iconBg}`}>
                  <Icon className={`size-5 ${card.iconColor}`} />
                </div>
                {'trend' in card && (
                  <span className={`text-xs font-medium ${card.trendColor}`}>
                    {card.trend}
                  </span>
                )}
              </div>
              <div className="mt-3">
                <p className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                  {card.label}
                </p>
                <p className="mt-1 text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                  {card.value}
                </p>
                {'badge' in card && card.badge && (
                  <Badge variant={card.badge.variant} className="mt-1.5">
                    {card.badge.label}
                  </Badge>
                )}
              </div>
            </Card>
          )
        })}
      </div>

      {/* Low Stock Products List */}
      {lowStockProducts.length > 0 && (
        <Card padding="lg">
          <div className="flex items-center gap-2 mb-3">
            <div className="rounded-lg bg-rose-100 p-2 dark:bg-rose-900/30">
              <AlertTriangle className="size-5 text-rose-600 dark:text-rose-400" />
            </div>
            <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
              Low Stock Products
            </h2>
            <span className="ml-auto rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-700 dark:bg-rose-900/30 dark:text-rose-400">
              {lowStockProducts.length} product{lowStockProducts.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="space-y-1.5">
            {lowStockProducts.map((p) => (
              <div key={p.id} className="flex items-center justify-between rounded-lg bg-neutral-50 px-3 py-2 dark:bg-neutral-800/50">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">{p.name_en}</p>
                  <p className="text-xs text-neutral-500">{p.sku}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-rose-600">{p.stock_qty}</p>
                  <p className="text-[10px] text-neutral-400">threshold: {p.low_stock_threshold}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Quick Actions + Backup Status */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card padding="lg" className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-brand-100 p-2 dark:bg-brand-900/30">
              <ShoppingCart className="size-5 text-brand-700 dark:text-brand-400" />
            </div>
            <h2 className="text-base font-semibold">
              {isBn ? 'দ্রুত কর্ম' : 'Quick Actions'}
            </h2>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Button variant="primary" size="lg" className="w-full justify-start gap-3 h-14 text-base">
              <ShoppingCart size={20} />
              <span className="truncate">{isBn ? 'নতুন বিক্রয়' : 'New Sale'}</span>
            </Button>
            <Button variant="secondary" size="lg" className="w-full justify-start gap-3 h-14 text-base">
              <Package size={20} />
              <span className="truncate">{isBn ? 'স্টক যোগ' : 'Add Stock'}</span>
            </Button>
            <Button variant="secondary" size="lg" className="w-full justify-start gap-3 h-14 text-base">
              <Users size={20} />
              <span className="truncate">{isBn ? 'পেমেন্ট নিন' : 'Collect Payment'}</span>
            </Button>
          </div>
        </Card>

        <Card padding="lg">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-neutral-100 p-2 dark:bg-neutral-800">
              <Cloud className="size-5 text-neutral-600 dark:text-neutral-400" />
            </div>
            <h2 className="text-base font-semibold">
              {isBn ? 'ব্যাকআপ' : 'Backup'}
            </h2>
          </div>
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-3 rounded-lg bg-neutral-50 p-3 dark:bg-neutral-800/50">
              <div className="flex size-9 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/30">
                <Clock className="size-4 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-neutral-500">
                  {isBn ? 'শেষ ব্যাকআপ' : 'Last Backup'}
                </p>
                <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                  {isBn ? 'কখনো হয়নি' : 'Never'}
                </p>
              </div>
            </div>
            <Button variant="secondary" size="sm" className="w-full" disabled>
              <Cloud size={16} />
              {isBn ? 'গুগল ড্রাইভে ব্যাকআপ' : 'Backup to Google Drive'}
            </Button>
          </div>
        </Card>
      </div>

      {/* Sales Trend Chart Placeholder */}
      <Card padding="lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-violet-100 p-2 dark:bg-violet-900/30">
              <TrendingUp className="size-5 text-violet-600 dark:text-violet-400" />
            </div>
            <h2 className="text-base font-semibold">
              {isBn ? 'গত ৭ দিনের বিক্রয়' : 'Last 7 Days Sales'}
            </h2>
          </div>
          <Button variant="ghost" size="sm" className="gap-1 text-xs">
            {isBn ? 'বিস্তারিত' : 'Details'}
            <ArrowRight size={14} />
          </Button>
        </div>
        <div className="mt-4">
          <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-neutral-200 bg-neutral-50/50 dark:border-neutral-700 dark:bg-neutral-900/30">
            {/* Decorative bars */}
            <div className="absolute inset-0 flex items-end justify-center gap-3 px-8 opacity-20">
              {[35, 55, 40, 70, 60, 80, 45].map((h, i) => (
                <div
                  key={i}
                  className="w-8 rounded-t-md bg-brand-300 dark:bg-brand-700"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="relative text-center">
              <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800">
                <TrendingUp className="size-6 text-neutral-400" />
              </div>
              <p className="text-sm font-medium text-neutral-400">
                {isBn ? 'এখনো কোনো বিক্রয় নেই' : 'No sales yet'}
              </p>
              <p className="mt-0.5 text-xs text-neutral-400">
                {isBn
                  ? 'প্রথম পণ্য যোগ করে বিক্রয় শুরু করুন'
                  : 'Add your first product to start selling'}
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
