# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal Finance Tracker - A modern full-stack web application for tracking income and expenses with rich visualizations. Built with React (Vite) frontend and Node.js/Express backend using SQLite database.

**Key URLs:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001

## Development Commands

### Starting the Application

```bash
# Start both frontend and backend concurrently (from project root)
npm run dev

# Start only frontend (from project root)
npm run dev:client

# Start only backend (from project root)
npm run dev:server
```

### Initial Setup

```bash
# Install all dependencies
cd server && npm install
cd ../client && npm install

# Seed test data (creates 120 sample transactions)
cd server && node scripts/seed-test-data.js
```

### Building

```bash
# Build frontend for production
cd client && npm run build

# Preview production build
cd client && npm run preview
```

### Database Management

```bash
# Reset database (delete and restart server to recreate)
rm server/data/finance.db
cd server && npm run dev

# Database location
server/data/finance.db
```

## Architecture

### Component Hierarchy Critical Pattern

The App component has a specific structure to avoid "QueryClient not set" errors:

```
App (QueryClientProvider wrapper)
  └─ AppContent (uses React Query hooks)
       ├─ Router
       ├─ PageLayout
       └─ Route components
```

**CRITICAL:** Never call React Query hooks (`useAddTransaction`, `useCategories`, etc.) before `QueryClientProvider`. Always keep hook calls inside `AppContent` or deeper components.

### State Management

- **React Query** handles ALL server state (transactions, categories, stats)
- **Optimistic updates** implemented in `useUpdateTransaction` and `useDeleteTransaction`
- **Cache invalidation** pattern: mutations invalidate related query keys
- **Toast notifications** integrated directly in custom hooks (not in components)

### API Client Pattern

All API calls go through `client/src/services/api.js`:
- Axios instance with `/api` base URL (proxied by Vite to :3001)
- Response interceptor automatically extracts `.data`
- Error interceptor standardizes error messages
- Organized into: `transactionsAPI`, `categoriesAPI`, `statsAPI`

### Database Schema

SQLite with WAL mode and foreign keys enabled. Two main tables:

**categories:**
- Seeded with 13 default categories on first run
- Has `type` constraint: 'income' or 'expense'
- Deletion prevented if transactions reference it

**transactions:**
- Foreign key to `category_id`
- Type must match category type (validated in backend)
- Indexed on: date, category_id, type

### Form Validation

All forms use `react-hook-form` + `zod` pattern:
1. Define Zod schema at top of component file
2. Use `zodResolver` in `useForm()`
3. Validation errors auto-populate in `Input` components via `errors` object

### Custom Hooks Pattern

Each entity has dedicated hooks file (`useTransactions.js`, `useCategories.js`, `useStats.js`):
- `use[Entity]()` - GET list
- `use[Entity](id)` - GET single
- `useAdd[Entity]()` - POST
- `useUpdate[Entity]()` - PUT
- `useDelete[Entity]()` - DELETE

Mutations include:
- `onSuccess`: toast notification + cache invalidation
- `onError`: toast error message
- `onMutate` (update/delete only): optimistic updates

### Backend Validation

Routes use `express-validator` middleware from `server/src/middleware/validation.js`:
- Transaction validation checks category type matches transaction type
- Category deletion checks for existing transactions
- All errors return standardized format with `details` array

## Key Files

- `client/src/App.jsx` - Main app structure, QueryClient config, keyboard shortcuts
- `server/src/models/database.js` - Schema, initialization, all SQL queries
- `server/src/routes/*.js` - API endpoints with validation
- `client/src/hooks/*.js` - React Query integration with toast notifications
- `client/tailwind.config.js` - Custom animations: fade-in, slide-up, slide-down, scale-in

## Component Patterns

### Loading States
Use skeleton components instead of spinners:
- `<TransactionSkeleton count={5} />`
- `<SummaryCardSkeleton />`
- `<ChartSkeleton height="320px" />`

### Animations
Available Tailwind classes:
- `animate-fade-in` - 0.2s fade
- `animate-slide-up` - 0.3s slide up
- `animate-slide-down` - 0.3s slide down
- `animate-scale-in` - 0.2s scale

### Icons
Uses `lucide-react`. Category icons are dynamic:
```jsx
const IconComponent = Icons[category.icon] || Icons.Circle;
```

## Keyboard Shortcuts

Implemented via `useKeyboardShortcuts` hook:
- **Ctrl/Cmd + N**: Open add transaction modal
- **Escape**: Close modals

## Common Gotchas

1. **Transaction type must match category type** - Backend validates this
2. **Cannot delete categories with transactions** - Returns 400 error with count
3. **Vite proxy only works in dev mode** - Production needs backend CORS config
4. **SQLite is synchronous** - better-sqlite3 blocks, don't use in async contexts
5. **Toast notifications in hooks, not components** - Already integrated in mutation callbacks
6. **Tailwind v3, not v4** - Downgraded due to PostCSS compatibility issues

## API Reference

See `server/API.md` for complete endpoint documentation.

Quick reference:
- Transactions: `/api/transactions` (GET, POST, PUT/:id, DELETE/:id)
- Categories: `/api/categories` (GET, POST, PUT/:id, DELETE/:id)
- Stats: `/api/stats/summary`, `/api/stats/by-category?type=expense`, `/api/stats/trends?months=6`

All query params and validation rules documented in `server/API.md`.
