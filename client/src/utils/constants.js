// Transaction types
export const TRANSACTION_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense',
};

// Color mapping for transaction types
export const TYPE_COLORS = {
  income: {
    bg: 'bg-green-100',
    text: 'text-green-800',
    border: 'border-green-200',
    icon: 'text-green-600',
  },
  expense: {
    bg: 'bg-red-100',
    text: 'text-red-800',
    border: 'border-red-200',
    icon: 'text-red-600',
  },
};

// Date range presets
export const DATE_RANGES = {
  THIS_MONTH: 'this_month',
  LAST_MONTH: 'last_month',
  LAST_3_MONTHS: 'last_3_months',
  LAST_6_MONTHS: 'last_6_months',
  THIS_YEAR: 'this_year',
  ALL_TIME: 'all_time',
};

// Chart colors (matching Tailwind palette)
export const CHART_COLORS = [
  '#10B981', // green-500
  '#3B82F6', // blue-500
  '#F59E0B', // amber-500
  '#EF4444', // red-500
  '#8B5CF6', // purple-500
  '#EC4899', // pink-500
  '#14B8A6', // teal-500
  '#F97316', // orange-500
  '#06B6D4', // cyan-500
  '#84CC16', // lime-500
];

// Navigation items
export const NAV_ITEMS = [
  {
    name: 'Dashboard',
    path: '/',
    icon: 'LayoutDashboard',
  },
  {
    name: 'Transactions',
    path: '/transactions',
    icon: 'Receipt',
  },
  {
    name: 'Categories',
    path: '/categories',
    icon: 'FolderOpen',
  },
];

// Pagination defaults
export const PAGINATION = {
  DEFAULT_LIMIT: 50,
  DEFAULT_OFFSET: 0,
};

// API query keys for React Query
export const QUERY_KEYS = {
  TRANSACTIONS: 'transactions',
  CATEGORIES: 'categories',
  STATS_SUMMARY: 'stats-summary',
  STATS_BY_CATEGORY: 'stats-by-category',
  STATS_TRENDS: 'stats-trends',
};
