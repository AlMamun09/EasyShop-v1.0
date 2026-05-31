# EasyShop — Phase 0 Foundation Design

## Overview

EasyShop is an offline-first PWA shop management system for Bangladeshi SME retailers. This document covers Phase 0 (Foundation): project scaffolding, database schema, design system, i18n, and app shell.

## Technology Stack

| Concern | Choice |
|---|---|
| **Build** | Vite 6 + React 19 + TypeScript 5 |
| **PWA** | vite-plugin-pwa (Workbox) |
| **Routing** | React Router v7 |
| **State / Data** | Zustand (app state) + Dexie.js (IndexedDB) |
| **Styling** | Tailwind CSS 4 + CSS variables (light + dark) |
| **i18n** | react-i18next with Intl polyfills |
| **Validation** | Zod |
| **Linting** | ESLint + Prettier |
| **Testing** | Vitest + React Testing Library |

## Architecture

Clean architecture with three layers:

- **data/** — Dexie DB schema, migrations, repositories (data access)
- **domain/** — TypeScript types, Zod validators, business logic utilities
- **presentation/** — Feature modules, shared components, pages

Each feature module (`features/<name>/`) is self-contained with components, hooks, and data access.

## Project Structure

```
dukanpro/
├── public/
├── src/
│   ├── app/               # App shell, router, providers
│   ├── data/
│   │   ├── db/            # Dexie schema + migrations
│   │   └── repositories/  # Data access objects
│   ├── domain/
│   │   ├── types/         # TypeScript interfaces
│   │   ├── validators/    # Zod schemas
│   │   └── utils/         # Shared helpers
│   ├── features/
│   │   ├── dashboard/
│   │   ├── sales/
│   │   ├── inventory/
│   │   ├── customers/
│   │   ├── suppliers/
│   │   ├── accounting/
│   │   ├── employees/
│   │   ├── reports/
│   │   └── settings/
│   ├── shared/
│   │   ├── components/    # ui/, layout/, forms/
│   │   ├── hooks/
│   │   ├── i18n/          # en.json, bn.json
│   │   └── lib/           # Utilities
│   └── styles/            # Global CSS, theme variables
├── docs/
├── tests/
└── config files
```

## Database Schema (Dexie.js)

All tables include `created_at`, `updated_at`, `is_deleted` via Dexie hooks.

```typescript
db.version(1).stores({
  stores:           '++id, name, type, phone',
  products:         '++id, sku, barcode, name_bn, name_en, category_id, brand, &sku, &barcode',
  categories:       '++id, name_bn, name_en, parent_id',
  invoices:         '++id, invoice_no, customer_id, employee_id, date, status, store_id',
  invoice_items:    '++id, invoice_id, product_id',
  customers:        '++id, name, phone, group_id, store_id',
  customer_payments:'++id, customer_id, date',
  suppliers:        '++id, name, phone, company, store_id',
  purchases:        '++id, supplier_id, date, store_id',
  purchase_items:   '++id, purchase_id, product_id',
  expenses:         '++id, category, date, store_id',
  employees:        '++id, name, phone, role, store_id',
  attendance:       '++id, employee_id, date',
  stock_adjustments:'++id, product_id, employee_id, date',
  audit_log:        '++id, employee_id, table_name, record_id, timestamp',
  store_settings:   '++id, store_id, key, value',
})
```

## Design System

- **Theme**: Light (default) + Dark mode, CSS variable driven
- **Typography**: Noto Sans Bengali for Bengali UI, system font for Latin fallback. Minimum 14sp/0.875rem body text.
- **Colors**: Brand palette — deep green, mustard, warm neutrals, high contrast text. Dark mode uses inverted/softer tones.
- **Touch targets**: Minimum 44px for interactive elements
- **Icons**: Lucide or custom SVG, always alongside text labels
- **Component library**: Button, Input, Card, Badge, Modal, Table, Toast, SearchBar, BottomNav, Sidebar, Select, Tabs

## i18n

- react-i18next with English (`en.json`) and Bengali (`bn.json`)
- Language toggle in settings appliesto all UI immediately
- Numbers and dates formatted per locale

## App Shell

- **Mobile**: Bottom navigation bar (Dashboard, Sales/POS, Inventory, Customers, More)
- **Desktop/Tablet**: Side navigation drawer with same items + sub-items
- Responsive breakpoint at 768px
- Auth/RBAC placeholder (simple PIN lock for Phase 0)
- Dashboard placeholder with empty state

## Phase 0 Deliverables

1. Project scaffold — Vite + React + TypeScript + Tailwind + full folder structure
2. Dexie DB schema — all tables, hooks for timestamps/soft-delete, migration framework
3. Design system — Tailwind theme (light + dark), CSS variables, shared UI component library
4. i18n setup — react-i18next, en.json + bn.json, language switcher hook
5. App shell — responsive layout, router, navigation, auth placeholder
6. Dashboard page — empty state with placeholder widgets
7. Settings page — language toggle, theme toggle, app lock placeholder
