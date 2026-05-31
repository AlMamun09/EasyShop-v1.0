# EasyShop Phase 0 — Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Scaffold the EasyShop PWA with database schema, design system, i18n, app shell, and placeholder pages.

**Architecture:** Clean architecture with data/domain/presentation layers. Dexie.js for IndexedDB. Feature-based folder structure. Tailwind CSS with light + dark themes. react-i18next for Bengali/English i18n.

**Tech Stack:** Vite 6, React 19, TypeScript 5, Tailwind CSS 4, Dexie.js, Zustand, react-i18next, React Router v7, Zod, Lucide React

---

### Task 1: Project Scaffold

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `tsconfig.app.json`
- Create: `.gitignore`
- Create: `src/vite-env.d.ts`
- Create: `src/main.tsx`

- [ ] **Step 1: Initialize Vite project with all dependencies**

```bash
cd F:\DokanPro

# Create package.json
@"
{
  "name": "easyshop",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
"@ | Set-Content -Path "package.json"

# Install core dependencies
npm install react react-dom react-router-dom dexie zustand react-i18next i18next i18next-browser-languagedetector zod lucide-react

# Install dev dependencies
npm install -D @vitejs/plugin-react typescript @types/react @types/react-dom vite tailwindcss @tailwindcss/vite postcss vitest @testing-library/react @testing-library/jest-dom jsdom eslint @eslint/js typescript-eslint prettier vite-plugin-pwa
```

- [ ] **Step 2: Create Vite config**

```typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'EasyShop',
        short_name: 'EasyShop',
        description: 'Smart Shop Management for Bangladeshi SME Retailers',
        theme_color: '#166534',
        background_color: '#f0fdf4',
        display: 'standalone',
        icons: [
          { src: '/icons/192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
    }),
  ],
})
```

- [ ] **Step 3: Create TS configs**

```json
// tsconfig.json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

```json
// tsconfig.app.json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true,
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"]
}
```

```json
// tsconfig.node.json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "noUncheckedSideEffectImports": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 4: Create index.html**

```html
<!doctype html>
<html lang="bn">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#166534" />
    <title>EasyShop</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 5: Create .gitignore**

```
node_modules/
dist/
.vite/
*.local
.env
.env.*

# Superpowers brainstorm artifacts
.superpowers/
```

- [ ] **Step 6: Create main.tsx and entry files**

```typescript
// src/vite-env.d.ts
/// <reference types="vite/client" />
```

```typescript
// src/main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from './app/App'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

- [ ] **Step 7: Verify dev server starts**

```bash
cd F:\DokanPro && npm run dev
Expected: Vite dev server running on http://localhost:5173
```

- [ ] **Step 8: Commit**

```bash
git init
git add -A
git commit -m "feat: scaffold EasyShop Vite + React project"
```

---

### Task 2: Tailwind Theme + Global Styles

**Files:**
- Create: `src/styles/globals.css`
- Modify: `src/main.tsx` (import already added above)
- Create: `public/favicon.svg`

- [ ] **Step 1: Create globals.css with Tailwind + theme variables**

```css
/* src/styles/globals.css */
@import "tailwindcss";

@theme {
  --color-brand-50: #f0fdf4;
  --color-brand-100: #dcfce7;
  --color-brand-200: #bbf7d0;
  --color-brand-300: #86efac;
  --color-brand-400: #4ade80;
  --color-brand-500: #22c55e;
  --color-brand-600: #16a34a;
  --color-brand-700: #15803d;
  --color-brand-800: #166534;
  --color-brand-900: #14532d;

  --color-accent-50: #fff7ed;
  --color-accent-100: #ffedd5;
  --color-accent-200: #fed7aa;
  --color-accent-300: #fdba74;
  --color-accent-400: #fb923c;
  --color-accent-500: #f59e0b;
  --color-accent-600: #d97706;
  --color-accent-700: #b45309;
  --color-accent-800: #92400e;
  --color-accent-900: #78350f;

  --font-sans: "Noto Sans Bengali", system-ui, -apple-system, sans-serif;

  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;

  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
}

@layer base {
  html {
    -webkit-tap-highlight-color: transparent;
  }

  body {
    @apply bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100;
    font-family: var(--font-sans);
    font-size: var(--text-base);
    line-height: 1.5;
  }

  :root {
    --toast-success: #16a34a;
    --toast-error: #dc2626;
    --toast-warning: #f59e0b;
  }
}
```

- [ ] **Step 2: Create favicon**

```xml
<!-- public/favicon.svg -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="20" fill="#166534"/>
  <text x="50" y="68" font-size="50" text-anchor="middle" fill="white" font-family="system-ui">ES</text>
</svg>
```

- [ ] **Step 3: Create placeholder icon files for PWA**

Create minimal 1-pixel placeholder icons (will be replaced with real assets later):

```bash
# Generate minimal placeholder icons (1x1 pixel PNGs as placeholders)
mkdir -p public/icons
# We'll use favicon for now; real icons added later
```

- [ ] **Step 4: Verify Tailwind compiles**

```bash
cd F:\DokanPro && npx vite build 2>&1 | Select-String -Pattern "error" -NotMatch
Expected: Build completes without errors
```

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: add Tailwind theme with brand colors and dark mode support"
```

---

### Task 3: i18n Setup (Bengali + English)

**Files:**
- Create: `src/shared/i18n/en.json`
- Create: `src/shared/i18n/bn.json`
- Create: `src/shared/i18n/index.ts`
- Create: `src/shared/hooks/useLanguage.ts`

- [ ] **Step 1: Create English locale**

```json
{
  "app": {
    "name": "EasyShop"
  },
  "nav": {
    "dashboard": "Dashboard",
    "sales": "Sales",
    "inventory": "Inventory",
    "customers": "Customers",
    "suppliers": "Suppliers",
    "accounting": "Accounting",
    "employees": "Employees",
    "reports": "Reports",
    "settings": "Settings"
  },
  "dashboard": {
    "title": "Dashboard",
    "todaysSales": "Today's Sales",
    "totalDue": "Total Due",
    "lowStock": "Low Stock",
    "newSale": "New Sale",
    "addStock": "Add Stock",
    "collectPayment": "Collect Payment",
    "noData": "No data yet. Start by adding your first product!"
  },
  "settings": {
    "title": "Settings",
    "language": "Language",
    "theme": "Theme",
    "light": "Light",
    "dark": "Dark",
    "system": "System",
    "appLock": "App Lock",
    "appLockDescription": "Secure the app with a PIN code"
  },
  "common": {
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete",
    "edit": "Edit",
    "search": "Search",
    "loading": "Loading...",
    "confirm": "Confirm",
    "back": "Back",
    "next": "Next",
    "done": "Done"
  }
}
```

- [ ] **Step 2: Create Bengali locale**

```json
{
  "app": {
    "name": "ইজিশপ"
  },
  "nav": {
    "dashboard": "ড্যাশবোর্ড",
    "sales": "বিক্রয়",
    "inventory": "মজুদ",
    "customers": "গ্রাহক",
    "suppliers": "সরবরাহকারী",
    "accounting": "হিসাব",
    "employees": "কর্মচারী",
    "reports": "রিপোর্ট",
    "settings": "সেটিংস"
  },
  "dashboard": {
    "title": "ড্যাশবোর্ড",
    "todaysSales": "আজকের বিক্রয়",
    "totalDue": "মোট বাকি",
    "lowStock": "স্বল্প মজুদ",
    "newSale": "নতুন বিক্রয়",
    "addStock": "মজুদ যোগ",
    "collectPayment": "পেমেন্ট সংগ্রহ",
    "noData": "কোনো তথ্য নেই। আপনার প্রথম পণ্য যোগ করে শুরু করুন!"
  },
  "settings": {
    "title": "সেটিংস",
    "language": "ভাষা",
    "theme": "থিম",
    "light": "হালকা",
    "dark": "গাঢ়",
    "system": "সিস্টেম",
    "appLock": "অ্যাপ লক",
    "appLockDescription": "পিন কোড দিয়ে অ্যাপ সুরক্ষিত করুন"
  },
  "common": {
    "save": "সংরক্ষণ",
    "cancel": "বাতিল",
    "delete": "মুছুন",
    "edit": "সম্পাদনা",
    "search": "অনুসন্ধান",
    "loading": "লোড হচ্ছে...",
    "confirm": "নিশ্চিত",
    "back": "পিছনে",
    "next": "পরবর্তী",
    "done": "সম্পন্ন"
  }
}
```

- [ ] **Step 3: Create i18n config**

```typescript
// src/shared/i18n/index.ts
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import en from './en.json'
import bn from './bn.json'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      bn: { translation: bn },
    },
    fallbackLng: 'bn',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
    },
  })

export default i18n
```

- [ ] **Step 4: Create useLanguage hook**

```typescript
// src/shared/hooks/useLanguage.ts
import { useTranslation } from 'react-i18next'

export function useLanguage() {
  const { i18n } = useTranslation()
  const language = i18n.language

  const setLanguage = (lang: 'bn' | 'en') => {
    i18n.changeLanguage(lang)
  }

  const toggleLanguage = () => {
    setLanguage(language === 'bn' ? 'en' : 'bn')
  }

  return {
    language,
    isBengali: language === 'bn',
    isEnglish: language === 'en',
    setLanguage,
    toggleLanguage,
  }
}
```

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: add i18n with Bengali and English locales"
```

---

### Task 4: Domain Types

**Files:**
- Create: `src/domain/types/index.ts`

- [ ] **Step 1: Create all TypeScript interfaces matching the schema**

```typescript
// src/domain/types/index.ts

export interface Store {
  id?: number
  name: string
  type: 'retail' | 'pharmacy' | 'wholesale' | 'specialty'
  address?: string
  phone?: string
  currency: string
  tax_rate?: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface Product {
  id?: number
  sku: string
  barcode?: string
  name_bn: string
  name_en: string
  category_id?: number
  brand?: string
  unit: string
  cost_price: number
  selling_price: number
  stock_qty: number
  low_stock_threshold: number
  expiry_date?: string
  store_id: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface Category {
  id?: number
  name_bn: string
  name_en: string
  parent_id?: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface Invoice {
  id?: number
  invoice_no: string
  customer_id?: number
  employee_id?: number
  subtotal: number
  discount: number
  tax: number
  total: number
  paid_amount: number
  due_amount: number
  payment_method: 'cash' | 'bkash' | 'nagad' | 'rocket' | 'card' | 'baki'
  status: 'draft' | 'completed' | 'refunded'
  note?: string
  store_id: number
  date: string
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface InvoiceItem {
  id?: number
  invoice_id: number
  product_id: number
  quantity: number
  unit_price: number
  discount: number
  total: number
}

export interface Customer {
  id?: number
  name: string
  phone: string
  address?: string
  nid?: string
  total_due: number
  credit_limit?: number
  loyalty_points: number
  group_id?: number
  store_id: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface CustomerPayment {
  id?: number
  customer_id: number
  amount: number
  payment_method: string
  note?: string
  date: string
  created_at: string
}

export interface Supplier {
  id?: number
  name: string
  company?: string
  phone: string
  address?: string
  total_due: number
  store_id: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface Purchase {
  id?: number
  supplier_id: number
  invoice_no: string
  total: number
  paid: number
  due: number
  date: string
  store_id: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface PurchaseItem {
  id?: number
  purchase_id: number
  product_id: number
  quantity: number
  unit_price: number
  total: number
}

export interface Expense {
  id?: number
  category: string
  amount: number
  note?: string
  date: string
  employee_id?: number
  store_id: number
  created_at: string
}

export interface Employee {
  id?: number
  name: string
  phone: string
  role: 'owner' | 'manager' | 'cashier' | 'viewer'
  salary: number
  join_date: string
  nid?: string
  address?: string
  store_id: number
  created_at: string
  updated_at: string
  is_deleted: boolean
}

export interface Attendance {
  id?: number
  employee_id: number
  date: string
  status: 'present' | 'absent' | 'half-day' | 'leave'
  created_at: string
}

export interface StockAdjustment {
  id?: number
  product_id: number
  qty_change: number
  reason: string
  employee_id?: number
  date: string
  created_at: string
}

export interface AuditLog {
  id?: number
  employee_id?: number
  action: string
  table_name: string
  record_id: number
  old_value_json?: string
  new_value_json?: string
  timestamp: string
}

export interface StoreSetting {
  id?: number
  store_id: number
  key: string
  value: string
}

export type NavItem = 'dashboard' | 'sales' | 'inventory' | 'customers' | 'suppliers' | 'accounting' | 'employees' | 'reports' | 'settings'
```

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat: add domain types for all entities"
```

---

### Task 5: Dexie DB Schema

**Files:**
- Create: `src/data/db/schema.ts`
- Create: `src/data/db/migrations.ts`
- Create: `src/data/db/index.ts`

- [ ] **Step 1: Create Dexie schema with all tables**

```typescript
// src/data/db/schema.ts
import Dexie, { type Table } from 'dexie'
import type {
  Store, Product, Category, Invoice, InvoiceItem,
  Customer, CustomerPayment, Supplier, Purchase, PurchaseItem,
  Expense, Employee, Attendance, StockAdjustment, AuditLog, StoreSetting,
} from '@/domain/types'

export class EasyShopDB extends Dexie {
  stores!: Table<Store, number>
  products!: Table<Product, number>
  categories!: Table<Category, number>
  invoices!: Table<Invoice, number>
  invoice_items!: Table<InvoiceItem, number>
  customers!: Table<Customer, number>
  customer_payments!: Table<CustomerPayment, number>
  suppliers!: Table<Supplier, number>
  purchases!: Table<Purchase, number>
  purchase_items!: Table<PurchaseItem, number>
  expenses!: Table<Expense, number>
  employees!: Table<Employee, number>
  attendance!: Table<Attendance, number>
  stock_adjustments!: Table<StockAdjustment, number>
  audit_log!: Table<AuditLog, number>
  store_settings!: Table<StoreSetting, number>

  constructor() {
    super('EasyShop')

    this.version(1).stores({
      stores: '++id, name, type, phone, is_deleted',
      products: '++id, &sku, &barcode, name_bn, name_en, category_id, brand, store_id, is_deleted',
      categories: '++id, name_bn, name_en, parent_id, is_deleted',
      invoices: '++id, invoice_no, customer_id, employee_id, date, status, store_id, is_deleted',
      invoice_items: '++id, invoice_id, product_id',
      customers: '++id, name, phone, group_id, store_id, is_deleted',
      customer_payments: '++id, customer_id, date',
      suppliers: '++id, name, phone, company, store_id, is_deleted',
      purchases: '++id, supplier_id, date, store_id, is_deleted',
      purchase_items: '++id, purchase_id, product_id',
      expenses: '++id, category, date, store_id',
      employees: '++id, name, phone, role, store_id, is_deleted',
      attendance: '++id, employee_id, date',
      stock_adjustments: '++id, product_id, employee_id, date',
      audit_log: '++id, employee_id, table_name, record_id, timestamp',
      store_settings: '++id, store_id, key, value',
    })

    this.hook('creating', (primKey, obj, transaction) => {
      const now = new Date().toISOString()
      ;(obj as any).created_at = now
      ;(obj as any).updated_at = now
      if ((obj as any).is_deleted === undefined) {
        ;(obj as any).is_deleted = false
      }
    })

    this.hook('updating', (modifications, primKey, obj, transaction) => {
      ;(modifications as any).updated_at = new Date().toISOString()
    })
  }
}

export const db = new EasyShopDB()
```

- [ ] **Step 2: Create migration framework**

```typescript
// src/data/db/migrations.ts
import { db } from './schema'

const migrations: Record<number, () => Promise<void>> = {
  // Migration 2: Future migration example
  // 2: async () => {
  //   // Add new index to products table
  //   await db.version(2).stores({
  //     products: '++id, &sku, &barcode, name_bn, name_en, supplier_id, store_id',
  //   })
  // },
}

export async function runMigrations(): Promise<void> {
  const storedVersion = localStorage.getItem('easyshop_db_version')
  const currentVersion = db.verno

  if (storedVersion) {
    const version = parseInt(storedVersion, 10)
    for (let v = version + 1; v <= currentVersion; v++) {
      if (migrations[v]) {
        await migrations[v]()
      }
    }
  }

  localStorage.setItem('easyshop_db_version', currentVersion.toString())
}
```

- [ ] **Step 3: Create DB index barrel export**

```typescript
// src/data/db/index.ts
export { db, EasyShopDB } from './schema'
export { runMigrations } from './migrations'
```

- [ ] **Step 4: Write a test to verify DB initializes**

```typescript
// src/data/db/__tests__/schema.test.ts
import { describe, it, expect, beforeAll } from 'vitest'
import { db } from '../schema'

describe('EasyShopDB', () => {
  beforeAll(async () => {
    await db.open()
  })

  it('should have all required tables', () => {
    expect(db.tables.length).toBeGreaterThan(0)
    const tableNames = db.tables.map(t => t.name)
    expect(tableNames).toContain('products')
    expect(tableNames).toContain('invoices')
    expect(tableNames).toContain('customers')
    expect(tableNames).toContain('suppliers')
    expect(tableNames).toContain('employees')
    expect(tableNames).toContain('stores')
  })

  it('should create a store and read it back', async () => {
    const id = await db.stores.add({
      name: 'Test Store',
      type: 'retail',
      currency: 'BDT',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      is_deleted: false,
    })

    const store = await db.stores.get(id)
    expect(store).toBeDefined()
    expect(store!.name).toBe('Test Store')

    await db.stores.delete(id)
  })
})
```

- [ ] **Step 5: Run tests**

```bash
cd F:\DokanPro && npx vitest run src/data/db/__tests__/schema.test.ts
Expected: Tests pass
```

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: add Dexie database schema with all tables and migrations"
```

---

### Task 6: Theme Store (Zustand)

**Files:**
- Create: `src/shared/stores/themeStore.ts`

- [ ] **Step 1: Create theme store**

```typescript
// src/shared/stores/themeStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Theme = 'light' | 'dark' | 'system'

interface ThemeState {
  theme: Theme
  resolvedTheme: 'light' | 'dark'
  setTheme: (theme: Theme) => void
}

function getSystemTheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'system',
      resolvedTheme: getSystemTheme(),
      setTheme: (theme: Theme) => {
        const resolved = theme === 'system' ? getSystemTheme() : theme
        document.documentElement.classList.toggle('dark', resolved === 'dark')
        set({ theme, resolvedTheme: resolved })
      },
    }),
    { name: 'easyshop-theme' },
  ),
)
```

- [ ] **Step 2: Add theme initialization to App**

The theme should be applied on app load. Add to providers.

- [ ] **Step 3: Commit**

```bash
git add -A && git commit -m "feat: add theme store with light/dark/system support"
```

---

### Task 7: Shared UI Component Library

**Files:**
- Create: `src/shared/components/ui/Button.tsx`
- Create: `src/shared/components/ui/Input.tsx`
- Create: `src/shared/components/ui/Card.tsx`
- Create: `src/shared/components/ui/Badge.tsx`
- Create: `src/shared/components/ui/Modal.tsx`
- Create: `src/shared/components/ui/Toast.tsx`
- Create: `src/shared/components/ui/SearchBar.tsx`
- Create: `src/shared/components/ui/Select.tsx`
- Create: `src/shared/components/ui/Tabs.tsx`
- Create: `src/shared/components/ui/index.ts`

- [ ] **Step 1: Create Button component**

```typescript
// src/shared/components/ui/Button.tsx
import { type ButtonHTMLAttributes, forwardRef } from 'react'

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-brand-700 text-white hover:bg-brand-800 dark:bg-brand-600 dark:hover:bg-brand-700',
  secondary: 'bg-neutral-200 text-neutral-900 hover:bg-neutral-300 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700',
  danger: 'bg-red-600 text-white hover:bg-red-700',
  ghost: 'bg-transparent text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800',
}

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm min-h-[36px]',
  md: 'px-4 py-2 text-base min-h-[44px]',
  lg: 'px-6 py-3 text-lg min-h-[52px]',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, disabled, className = '', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={`
          inline-flex items-center justify-center gap-2 rounded-lg font-medium
          transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2
          disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer
          ${variantStyles[variant]} ${sizeStyles[size]} ${className}
        `}
        {...props}
      >
        {loading && (
          <svg className="animate-spin size-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'
```

- [ ] **Step 2: Create Input component**

```typescript
// src/shared/components/ui/Input.tsx
import { type InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`
            rounded-lg border border-neutral-300 bg-white px-3 py-2 text-base
            placeholder:text-neutral-400
            focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20
            dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100
            dark:placeholder:text-neutral-500
            disabled:opacity-50 disabled:cursor-not-allowed
            min-h-[44px] ${className}
          `}
          {...props}
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    )
  },
)

Input.displayName = 'Input'
```

- [ ] **Step 3: Create Card component**

```typescript
// src/shared/components/ui/Card.tsx
import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddingStyles = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
}

export function Card({ padding = 'md', className = '', children, ...props }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 ${paddingStyles[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`mb-4 ${className}`} {...props} />
}

export function CardTitle({ className = '', ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={`text-lg font-semibold ${className}`} {...props} />
}
```

- [ ] **Step 4: Create Badge, Modal, Toast, SearchBar, Select, Tabs components**

```typescript
// src/shared/components/ui/Badge.tsx
import type { HTMLAttributes } from 'react'

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300',
  success: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300',
  danger: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
  info: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
}

export function Badge({ variant = 'default', className = '', children, ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}
```

```typescript
// src/shared/components/ui/Modal.tsx
import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    if (open) document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => e.target === overlayRef.current && onClose()}
    >
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl dark:bg-neutral-900">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-300 cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
```

```typescript
// src/shared/components/ui/Toast.tsx
import { create } from 'zustand'
import { CheckCircle, AlertCircle, AlertTriangle, X } from 'lucide-react'

type ToastType = 'success' | 'error' | 'warning'

interface Toast {
  id: string
  type: ToastType
  message: string
}

interface ToastStore {
  toasts: Toast[]
  show: (type: ToastType, message: string) => void
  dismiss: (id: string) => void
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  show: (type, message) => {
    const id = crypto.randomUUID()
    set((s) => ({ toasts: [...s.toasts, { id, type, message }] }))
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }))
    }, 4000)
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}))

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
}

const styles = {
  success: 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900 dark:border-green-700 dark:text-green-300',
  error: 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900 dark:border-red-700 dark:text-red-300',
  warning: 'bg-amber-50 border-amber-200 text-amber-800 dark:bg-amber-900 dark:border-amber-700 dark:text-amber-300',
}

export function ToastContainer() {
  const { toasts, dismiss } = useToastStore()

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2">
      {toasts.map((toast) => {
        const Icon = icons[toast.type]
        return (
          <div
            key={toast.id}
            className={`flex items-center gap-3 rounded-lg border px-4 py-3 shadow-lg min-w-[300px] animate-slide-up ${styles[toast.type]}`}
          >
            <Icon size={18} className="shrink-0" />
            <p className="flex-1 text-sm">{toast.message}</p>
            <button onClick={() => dismiss(toast.id)} className="shrink-0 cursor-pointer">
              <X size={16} />
            </button>
          </div>
        )
      })}
    </div>
  )
}
```

```typescript
// src/shared/components/ui/SearchBar.tsx
import { Search } from 'lucide-react'
import { type InputHTMLAttributes, forwardRef } from 'react'

interface SearchBarProps extends InputHTMLAttributes<HTMLInputElement> {
  onSearch?: (value: string) => void
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  ({ onSearch, className = '', ...props }, ref) => {
    return (
      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
        <input
          ref={ref}
          type="search"
          className={`
            w-full rounded-lg border border-neutral-300 bg-white py-2 pl-10 pr-3 text-base
            placeholder:text-neutral-400
            focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20
            dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100
            min-h-[44px] ${className}
          `}
          {...props}
        />
      </div>
    )
  },
)

SearchBar.displayName = 'SearchBar'
```

```typescript
// src/shared/components/ui/Select.tsx
import { type SelectHTMLAttributes, forwardRef } from 'react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: { value: string; label: string }[]
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, className = '', id, ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={selectId} className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={`
            rounded-lg border border-neutral-300 bg-white px-3 py-2 text-base
            focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20
            dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100
            min-h-[44px] ${className}
          `}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>
    )
  },
)

Select.displayName = 'Select'
```

```typescript
// src/shared/components/ui/Tabs.tsx
import { type ReactNode } from 'react'

interface Tab {
  id: string
  label: string
  content?: ReactNode
}

interface TabsProps {
  tabs: Tab[]
  activeTab: string
  onChange: (id: string) => void
  className?: string
}

export function Tabs({ tabs, activeTab, onChange, className = '' }: TabsProps) {
  return (
    <div className={`flex border-b border-neutral-200 dark:border-neutral-800 ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`
            px-4 py-2.5 text-sm font-medium border-b-2 transition-colors cursor-pointer
            ${activeTab === tab.id
              ? 'border-brand-700 text-brand-700 dark:border-brand-500 dark:text-brand-500'
              : 'border-transparent text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
```

- [ ] **Step 5: Create UI components barrel export**

```typescript
// src/shared/components/ui/index.ts
export { Button } from './Button'
export { Input } from './Input'
export { Card, CardHeader, CardTitle } from './Card'
export { Badge } from './Badge'
export { Modal } from './Modal'
export { ToastContainer, useToastStore } from './Toast'
export { SearchBar } from './SearchBar'
export { Select } from './Select'
export { Tabs } from './Tabs'
```

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: add shared UI component library"
```

---

### Task 8: App Shell, Layout, and Router

**Files:**
- Create: `src/shared/layout/AppLayout.tsx`
- Create: `src/shared/layout/BottomNav.tsx`
- Create: `src/shared/layout/Sidebar.tsx`
- Create: `src/shared/layout/TopBar.tsx`
- Create: `src/app/router.tsx`
- Create: `src/app/providers.tsx`
- Modify: `src/app/App.tsx`

- [ ] **Step 1: Create navigation components**

```typescript
// src/shared/layout/BottomNav.tsx
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ShoppingCart, Package, Users, Settings } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { NavItem } from '@/domain/types'

const navItems: { id: NavItem; icon: typeof LayoutDashboard; labelKey: string }[] = [
  { id: 'dashboard', icon: LayoutDashboard, labelKey: 'nav.dashboard' },
  { id: 'sales', icon: ShoppingCart, labelKey: 'nav.sales' },
  { id: 'inventory', icon: Package, labelKey: 'nav.inventory' },
  { id: 'customers', icon: Users, labelKey: 'nav.customers' },
  { id: 'settings', icon: Settings, labelKey: 'nav.settings' },
]

export function BottomNav() {
  const { t } = useTranslation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950 md:hidden">
      <div className="flex items-center justify-around">
        {navItems.map(({ id, icon: Icon, labelKey }) => (
          <NavLink
            key={id}
            to={id === 'dashboard' ? '/' : `/${id}`}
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
```

```typescript
// src/shared/layout/Sidebar.tsx
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  LayoutDashboard, ShoppingCart, Package, Users, Truck,
  Receipt, UsersRound, BarChart3, Settings, X,
} from 'lucide-react'
import type { NavItem } from '@/domain/types'

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const navItems: { id: NavItem; icon: typeof LayoutDashboard; labelKey: string }[] = [
  { id: 'dashboard', icon: LayoutDashboard, labelKey: 'nav.dashboard' },
  { id: 'sales', icon: ShoppingCart, labelKey: 'nav.sales' },
  { id: 'inventory', icon: Package, labelKey: 'nav.inventory' },
  { id: 'customers', icon: Users, labelKey: 'nav.customers' },
  { id: 'suppliers', icon: Truck, labelKey: 'nav.suppliers' },
  { id: 'accounting', icon: Receipt, labelKey: 'nav.accounting' },
  { id: 'employees', icon: UsersRound, labelKey: 'nav.employees' },
  { id: 'reports', icon: BarChart3, labelKey: 'nav.reports' },
  { id: 'settings', icon: Settings, labelKey: 'nav.settings' },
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
          {navItems.map(({ id, icon: Icon, labelKey }) => (
            <NavLink
              key={id}
              to={id === 'dashboard' ? '/' : `/${id}`}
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
```

- [ ] **Step 2: Create TopBar**

```typescript
// src/shared/layout/TopBar.tsx
import { Menu, Moon, Sun } from 'lucide-react'
import { useThemeStore } from '@/shared/stores/themeStore'

interface TopBarProps {
  onMenuClick: () => void
}

export function TopBar({ onMenuClick }: TopBarProps) {
  const { theme, setTheme } = useThemeStore()

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <header className="flex h-16 items-center justify-between border-b border-neutral-200 bg-white px-4 dark:border-neutral-800 dark:bg-neutral-950">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 md:hidden cursor-pointer"
        aria-label="Toggle menu"
      >
        <Menu size={22} />
      </button>
      <div className="hidden md:block" />
      <button
        onClick={toggleTheme}
        className="rounded-lg p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </button>
    </header>
  )
}
```

- [ ] **Step 3: Create AppLayout**

```typescript
// src/shared/layout/AppLayout.tsx
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { BottomNav } from './BottomNav'
import { ToastContainer } from '@/shared/components/ui/Toast'

export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-1 flex-col md:ml-64">
        <TopBar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 pb-20 md:pb-4">
          <Outlet />
        </main>
      </div>
      <BottomNav />
      <ToastContainer />
    </div>
  )
}
```

- [ ] **Step 4: Create Router**

```typescript
// src/app/router.tsx
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppLayout } from '@/shared/layout/AppLayout'
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage'
import { SettingsPage } from '@/features/settings/pages/SettingsPage'

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'sales', element: <div className="p-8 text-center text-neutral-500">Sales — Coming Soon</div> },
      { path: 'inventory', element: <div className="p-8 text-center text-neutral-500">Inventory — Coming Soon</div> },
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
```

- [ ] **Step 5: Create Providers wrapper**

```typescript
// src/app/providers.tsx
import { useEffect } from 'react'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { useThemeStore } from '@/shared/stores/themeStore'
import '@/shared/i18n'

function ThemeInitializer({ children }: { children: React.ReactNode }) {
  const setTheme = useThemeStore((s) => s.setTheme)
  const theme = useThemeStore((s) => s.theme)

  useEffect(() => {
    setTheme(theme)
  }, [theme, setTheme])

  return <>{children}</>
}

export function Providers() {
  return (
    <ThemeInitializer>
      <RouterProvider router={router} />
    </ThemeInitializer>
  )
}
```

- [ ] **Step 6: Update App.tsx**

```typescript
// src/app/App.tsx
import { Providers } from './providers'

export function App() {
  return <Providers />
}
```

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat: add app shell with responsive layout, navigation, and router"
```

---

### Task 9: Dashboard Page (Placeholder)

**Files:**
- Create: `src/features/dashboard/pages/DashboardPage.tsx`

- [ ] **Step 1: Create Dashboard page**

```typescript
// src/features/dashboard/pages/DashboardPage.tsx
import { useTranslation } from 'react-i18next'
import { Card, CardTitle } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Badge } from '@/shared/components/ui/Badge'
import { ShoppingCart, Package, DollarSign, AlertTriangle, TrendingUp } from 'lucide-react'

export function DashboardPage() {
  const { t } = useTranslation()

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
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

      {/* Quick Actions */}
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

      {/* Sales Trend Placeholder */}
      <Card>
        <CardTitle>Sales Trend (Last 7 Days)</CardTitle>
        <div className="mt-4 flex h-48 items-center justify-center rounded-lg border-2 border-dashed border-neutral-200 dark:border-neutral-700">
          <p className="text-neutral-400">{t('dashboard.noData')}</p>
        </div>
      </Card>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat: add dashboard page with KPI cards and quick actions"
```

---

### Task 10: Settings Page

**Files:**
- Create: `src/features/settings/pages/SettingsPage.tsx`

- [ ] **Step 1: Create Settings page**

```typescript
// src/features/settings/pages/SettingsPage.tsx
import { useTranslation } from 'react-i18next'
import { Card, CardHeader, CardTitle } from '@/shared/components/ui/Card'
import { Button } from '@/shared/components/ui/Button'
import { Select } from '@/shared/components/ui/Select'
import { Tabs } from '@/shared/components/ui/Tabs'
import { useThemeStore } from '@/shared/stores/themeStore'
import { useLanguage } from '@/shared/hooks/useLanguage'
import { Shield, Globe, Palette } from 'lucide-react'
import { useState } from 'react'

export function SettingsPage() {
  const { t } = useTranslation()
  const { language, setLanguage } = useLanguage()
  const { theme, setTheme } = useThemeStore()
  const [activeTab, setActiveTab] = useState('general')

  const tabs = [
    { id: 'general', label: 'General' },
    { id: 'appearance', label: t('settings.theme') },
    { id: 'security', label: t('settings.appLock') },
  ]

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl font-bold">{t('settings.title')}</h1>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'general' && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Globe size={20} />
              <CardTitle>{t('settings.language')}</CardTitle>
            </div>
          </CardHeader>
          <Select
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'bn' | 'en')}
            options={[
              { value: 'bn', label: 'বাংলা' },
              { value: 'en', label: 'English' },
            ]}
          />
        </Card>
      )}

      {activeTab === 'appearance' && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette size={20} />
              <CardTitle>{t('settings.theme')}</CardTitle>
            </div>
          </CardHeader>
          <div className="flex gap-3">
            <Button
              variant={theme === 'light' ? 'primary' : 'secondary'}
              onClick={() => setTheme('light')}
            >
              {t('settings.light')}
            </Button>
            <Button
              variant={theme === 'dark' ? 'primary' : 'secondary'}
              onClick={() => setTheme('dark')}
            >
              {t('settings.dark')}
            </Button>
            <Button
              variant={theme === 'system' ? 'primary' : 'secondary'}
              onClick={() => setTheme('system')}
            >
              {t('settings.system')}
            </Button>
          </div>
        </Card>
      )}

      {activeTab === 'security' && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield size={20} />
              <CardTitle>{t('settings.appLock')}</CardTitle>
            </div>
          </CardHeader>
          <p className="text-sm text-neutral-500">{t('settings.appLockDescription')}</p>
          <div className="mt-4">
            <Button variant="secondary" disabled>
              Set PIN (Coming Soon)
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add -A && git commit -m "feat: add settings page with language, theme, and security tabs"
```

---

### Task 11: Self-Review & Final Polish

- [ ] **Step 1: Verify the app builds**

```bash
cd F:\DokanPro && npm run build
Expected: Build completes with no errors
```

- [ ] **Step 2: Verify dev server runs**

```bash
cd F:\DokanPro && npm run dev
Expected: Server starts on http://localhost:5173, home page shows dashboard
```

- [ ] **Step 3: Run tests**

```bash
cd F:\DokanPro && npx vitest run
Expected: All tests pass
```

- [ ] **Step 4: Final commit if any fixes were needed**

```bash
git add -A && git commit -m "chore: fix build issues and polish"
```
