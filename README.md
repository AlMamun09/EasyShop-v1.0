# EasyShop — Offline-First Inventory & Sales Management

A **Bengali/English bilingual** point-of-sale and inventory management PWA for small retail shops in Bangladesh. Built with React 19, TypeScript, and Dexie (IndexedDB) for full offline capability.

## Quick Start

```bash
npm install
npm run dev       # → http://localhost:5173
npm run build     # tsc -b && vite build (both must pass)
npm run test      # vitest
```

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| UI | React 19 + TypeScript 6 | Modern, type-safe component model |
| Styling | Tailwind CSS v4 | Utility-first, dark mode via `dark:` |
| State | Zustand 5 | Lightweight stores (theme, toast) |
| Database | Dexie 4 (IndexedDB) | Offline-first, no backend required |
| Routing | react-router-dom 7 | Nested layouts, lazy routes |
| i18n | i18next + react-i18next | EN/BN with auto-detection |
| Icons | lucide-react | Consistent icon set |
| Build | Vite 8 + rolldown | Fast dev + production builds |
| PWA | vite-plugin-pwa | Service worker + offline caching |

## Architecture

```
src/
├── app/                    # App bootstrap (providers, router)
│   ├── App.tsx
│   ├── providers.tsx
│   └── router.tsx
├── data/
│   ├── db/
│   │   └── schema.ts       # Dexie schema + table definitions
│   └── repositories/       # Data access layer (async CRUD)
│       ├── productRepository.ts
│       ├── customerRepository.ts
│       └── invoiceRepository.ts
├── domain/
│   └── types/
│       └── index.ts         # All domain interfaces
├── features/               # Feature-sliced modules
│   ├── dashboard/          # KPI cards, low-stock alerts
│   │   └── pages/
│   ├── inventory/          # Products CRUD, categories, stock
│   │   ├── pages/
│   │   ├── components/
│   │   └── hooks/
│   ├── sales/              # Invoices, customers
│   │   ├── pages/
│   │   ├── components/
│   │   └── hooks/
│   └── settings/           # Language, theme, app lock
│       └── pages/
├── shared/
│   ├── components/ui/      # Design system primitives
│   │   ├── Button.tsx, Modal.tsx, Card.tsx, Input.tsx, ...
│   │   ├── ConfirmModal.tsx
│   │   ├── SearchBar.tsx, Select.tsx, Badge.tsx, Tabs.tsx
│   │   ├── Dropdown.tsx, DateInput.tsx, ImageInput.tsx
│   │   └── Toast.tsx       # Zustand-powered toast system
│   ├── hooks/              # Shared hooks (useLanguage)
│   ├── i18n/               # Translation files (en.json, bn.json)
│   ├── layout/             # App shell
│   │   ├── AppLayout.tsx   # Sidebar + TopBar + Outlet + BottomNav
│   │   ├── Sidebar.tsx     # Fixed desktop nav / mobile drawer
│   │   ├── TopBar.tsx      # Sticky header with theme toggle
│   │   └── BottomNav.tsx   # Mobile bottom tab bar
│   └── stores/             # Zustand stores (themeStore)
└── styles/
    └── globals.css         # Tailwind imports, brand theme tokens
```

### Key Design Decisions

**Offline-first:** All data lives in IndexedDB via Dexie. No server API calls. The PWA service worker caches the app shell for offline loading.

**Feature-sliced:** Each domain (`inventory`, `sales`, `dashboard`) is a self-contained folder with its own pages, components, and hooks. Shared UI lives in `shared/components/ui/`.

**Repository pattern:** Data access is abstracted behind repository objects with async methods. Components never touch Dexie directly.

**No ORM validation:** Domain types are TypeScript interfaces only — no Zod schemas or runtime validation yet. Dexie hooks auto-set `created_at`, `updated_at`, and `is_deleted` on all tables.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check + production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | ESLint check |
| `npm test` | Run vitest tests |
| `npm run test:watch` | Tests in watch mode |

## Project Status

| Feature | Status |
|---------|--------|
| Products CRUD | ✅ |
| Categories | ✅ |
| CSV import/export (upsert) | ✅ |
| Stock adjustments + history | ✅ |
| Image upload | ✅ |
| Multi-select filters | ✅ |
| Sales / Invoicing | 🚧 In progress |
| Customers | 🚧 In progress |
| Suppliers | ⏳ Planned |
| Purchases | ⏳ Planned |
| Expenses | ⏳ Planned |
| Employees / Attendance | ⏳ Planned |
| Reports | ⏳ Planned |
| Barcode scanning | 🔮 Future |
| Cloud sync | 🔮 Future |

## Conventions

### File Organization
- One component per file, named after the export
- Feature folders: `pages/` (routed entry points), `components/` (reusable), `hooks/` (data logic)
- Shared components in `shared/components/ui/` are generic and framework-agnostic

### Code Style
- No JSDoc comments — code should be self-documenting
- Tailwind classes for all styling (no CSS modules)
- `lucide-react` for icons
- `useTranslation()` from `react-i18next` for user-facing strings
- Zustand stores for cross-component state; `useState` for local state

### Database
- Dexie auto-hooks set `created_at`, `updated_at`, `is_deleted` on every record
- Soft deletes: set `is_deleted = true` instead of deleting rows
- Store ID is hardcoded as `1` (multi-store not yet implemented)
- Schema version bumps require `Ctrl+F5` hard refresh (or IndexedDB clear)

### Data Flow
```
Component → Hook (useProducts) → Repository (productRepository) → Dexie (db.products)
```

Hooks manage loading/error states. Repositories handle Dexie queries. Components render.

## Environment

No `.env` variables are required. The app runs entirely client-side.

## PWA

The app registers a service worker on build via `vite-plugin-pwa`. The service worker precaches all build assets and provides offline support. Update the `pwa` config in `vite.config.ts` to customize icons, manifest, or caching strategy.

## Browser Support

Targets modern browsers with IndexedDB support:
- Chrome 80+
- Firefox 75+
- Safari 13.1+
- Edge 80+

## License

MIT
