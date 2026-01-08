import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import PageLayout from './components/layout/PageLayout';
import Card from './components/common/Card';
import Modal from './components/common/Modal';
import TransactionList from './components/transactions/TransactionList';
import TransactionForm from './components/transactions/TransactionForm';
import SummaryCards from './components/dashboard/SummaryCards';
import SpendingChart from './components/dashboard/SpendingChart';
import IncomeVsExpensesChart from './components/dashboard/IncomeVsExpensesChart';
import TrendChart from './components/dashboard/TrendChart';
import CategoryBreakdown from './components/dashboard/CategoryBreakdown';
import CategoryList from './components/categories/CategoryList';
import { useTransactions, useAddTransaction, useUpdateTransaction, useDeleteTransaction } from './hooks/useTransactions';
import { useSummaryStats, useStatsByCategory, useTrendsStats } from './hooks/useStats';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

// Create Query Client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 30, // 30 minutes
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// Dashboard component
function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useSummaryStats();
  const { data: categoryStats, isLoading: categoryLoading } = useStatsByCategory({ type: 'expense' });
  const { data: trends, isLoading: trendsLoading } = useTrendsStats({ months: 6 });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Welcome to your Finance Tracker! Here's your financial overview.</p>
      </div>

      {/* Summary Cards */}
      <div className="mb-8">
        <SummaryCards stats={stats} isLoading={statsLoading} />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Spending Breakdown */}
        <Card title="Spending Breakdown" subtitle="Expenses by category" padding="normal">
          <SpendingChart data={categoryStats} isLoading={categoryLoading} />
        </Card>

        {/* Top Categories */}
        <Card title="Top Categories" subtitle="Your biggest expenses" padding="normal">
          <CategoryBreakdown data={categoryStats} isLoading={categoryLoading} type="expense" />
        </Card>
      </div>

      {/* Trends Chart */}
      <div className="mb-8">
        <Card title="Financial Trends" subtitle="Last 6 months" padding="normal">
          <TrendChart data={trends} isLoading={trendsLoading} />
        </Card>
      </div>

      {/* Income vs Expenses */}
      <div className="mb-8">
        <Card title="Income vs Expenses" subtitle="Monthly comparison" padding="normal">
          <IncomeVsExpensesChart data={trends} isLoading={trendsLoading} />
        </Card>
      </div>
    </div>
  );
}

function Transactions() {
  const [filters, setFilters] = useState({});
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [deletingTransaction, setDeletingTransaction] = useState(null);

  const { data, isLoading } = useTransactions(filters);
  const addMutation = useAddTransaction();
  const updateMutation = useUpdateTransaction();
  const deleteMutation = useDeleteTransaction();

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
  };

  const handleDelete = (transaction) => {
    setDeletingTransaction(transaction);
  };

  const confirmDelete = () => {
    if (deletingTransaction) {
      deleteMutation.mutate(deletingTransaction.id, {
        onSuccess: () => {
          setDeletingTransaction(null);
        },
      });
    }
  };

  const handleUpdateSubmit = (formData) => {
    updateMutation.mutate(
      { id: editingTransaction.id, data: formData },
      {
        onSuccess: () => {
          setEditingTransaction(null);
        },
      }
    );
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Transactions</h1>
        <p className="mt-2 text-gray-600">View and manage all your financial transactions.</p>
      </div>

      <TransactionList
        transactions={data?.transactions || []}
        isLoading={isLoading}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onFilterChange={setFilters}
      />

      {/* Edit Modal */}
      <Modal
        isOpen={!!editingTransaction}
        onClose={() => setEditingTransaction(null)}
        title="Edit Transaction"
        size="md"
      >
        {editingTransaction && (
          <TransactionForm
            initialData={editingTransaction}
            onSubmit={handleUpdateSubmit}
            onCancel={() => setEditingTransaction(null)}
            isSubmitting={updateMutation.isPending}
          />
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deletingTransaction}
        onClose={() => setDeletingTransaction(null)}
        title="Delete Transaction"
        size="sm"
      >
        {deletingTransaction && (
          <div>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this transaction? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeletingTransaction(null)}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg"
                disabled={deleteMutation.isPending}
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                disabled={deleteMutation.isPending}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg disabled:opacity-50"
              >
                {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

function Categories() {
  return <CategoryList />;
}

// AppContent component that uses hooks (must be inside QueryClientProvider)
function AppContent() {
  const [showAddTransaction, setShowAddTransaction] = useState(false);
  const addMutation = useAddTransaction();

  const handleAddTransactionClick = () => {
    setShowAddTransaction(true);
  };

  const handleAddSubmit = (formData) => {
    addMutation.mutate(formData, {
      onSuccess: () => {
        setShowAddTransaction(false);
      },
    });
  };

  // Keyboard shortcuts
  useKeyboardShortcuts([
    {
      key: 'n',
      ctrlKey: true,
      handler: handleAddTransactionClick,
      allowInInput: false,
    },
    {
      key: 'Escape',
      handler: () => setShowAddTransaction(false),
      allowInInput: true,
    },
  ]);

  return (
    <Router>
      <PageLayout onAddTransaction={handleAddTransactionClick}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        {/* Global Add Transaction Modal */}
        <Modal
          isOpen={showAddTransaction}
          onClose={() => setShowAddTransaction(false)}
          title="Add New Transaction"
          size="md"
        >
          <TransactionForm
            onSubmit={handleAddSubmit}
            onCancel={() => setShowAddTransaction(false)}
            isSubmitting={addMutation.isPending}
          />
        </Modal>
      </PageLayout>
    </Router>
  );
}

// Main App component - wraps everything with providers
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#fff',
            color: '#363636',
            fontWeight: '500',
          },
          success: {
            iconTheme: {
              primary: '#10B981',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: '#fff',
            },
          },
        }}
      />
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
