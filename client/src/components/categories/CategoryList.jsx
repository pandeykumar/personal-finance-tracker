import { useState } from 'react';
import CategoryCard from './CategoryCard';
import CategoryForm from './CategoryForm';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { Plus } from 'lucide-react';
import { useCategories, useAddCategory, useUpdateCategory, useDeleteCategory } from '../../hooks/useCategories';

const CategoryList = () => {
  const [filter, setFilter] = useState('all'); // 'all', 'income', 'expense'
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deletingCategory, setDeletingCategory] = useState(null);

  // Fetch categories with optional filter
  const { data: categories = [], isLoading } = useCategories(filter === 'all' ? null : filter);
  const addMutation = useAddCategory();
  const updateMutation = useUpdateCategory();
  const deleteMutation = useDeleteCategory();

  // Handlers
  const handleAdd = () => {
    setEditingCategory(null);
    setIsFormOpen(true);
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setIsFormOpen(true);
  };

  const handleDelete = (category) => {
    setDeletingCategory(category);
  };

  const confirmDelete = async () => {
    if (!deletingCategory) return;

    try {
      await deleteMutation.mutateAsync(deletingCategory.id);
      setDeletingCategory(null);
    } catch (error) {
      console.error('Delete failed:', error);
      // Error will be shown in the UI via mutation state
    }
  };

  const handleSubmit = async (data) => {
    try {
      if (editingCategory) {
        await updateMutation.mutateAsync({ id: editingCategory.id, data });
      } else {
        await addMutation.mutateAsync(data);
      }
      setIsFormOpen(false);
      setEditingCategory(null);
    } catch (error) {
      console.error('Submit failed:', error);
    }
  };

  // Group categories by type
  const incomeCategories = categories.filter((c) => c.type === 'income');
  const expenseCategories = categories.filter((c) => c.type === 'expense');

  // Loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-500 mt-1">Manage your income and expense categories</p>
        </div>
        <Button
          variant="primary"
          onClick={handleAdd}
          leftIcon={<Plus className="w-4 h-4" />}
        >
          Add Category
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 font-medium transition-colors relative ${
            filter === 'all'
              ? 'text-blue-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          All Categories
          {filter === 'all' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
          )}
        </button>
        <button
          onClick={() => setFilter('income')}
          className={`px-4 py-2 font-medium transition-colors relative ${
            filter === 'income'
              ? 'text-green-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Income
          {filter === 'income' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600"></div>
          )}
        </button>
        <button
          onClick={() => setFilter('expense')}
          className={`px-4 py-2 font-medium transition-colors relative ${
            filter === 'expense'
              ? 'text-red-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Expenses
          {filter === 'expense' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600"></div>
          )}
        </button>
      </div>

      {/* Categories List */}
      {categories.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <p className="text-gray-500 mb-4">
            No {filter !== 'all' && filter} categories yet
          </p>
          <Button variant="outline" onClick={handleAdd}>
            Create Your First Category
          </Button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Show grouped view when filter is 'all' */}
          {filter === 'all' ? (
            <>
              {/* Income Categories */}
              {incomeCategories.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="text-green-600">💰</span>
                    Income Categories
                    <span className="text-sm font-normal text-gray-500">
                      ({incomeCategories.length})
                    </span>
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {incomeCategories.map((category) => (
                      <CategoryCard
                        key={category.id}
                        category={category}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Expense Categories */}
              {expenseCategories.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="text-red-600">💸</span>
                    Expense Categories
                    <span className="text-sm font-normal text-gray-500">
                      ({expenseCategories.length})
                    </span>
                  </h2>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {expenseCategories.map((category) => (
                      <CategoryCard
                        key={category.id}
                        category={category}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            // Show flat list when filtered
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingCategory(null);
        }}
        title={editingCategory ? 'Edit Category' : 'Add New Category'}
      >
        <CategoryForm
          initialData={editingCategory}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingCategory(null);
          }}
          isSubmitting={addMutation.isPending || updateMutation.isPending}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deletingCategory}
        onClose={() => setDeletingCategory(null)}
        title="Delete Category"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Are you sure you want to delete the category{' '}
            <span className="font-semibold">{deletingCategory?.name}</span>?
          </p>
          {deleteMutation.isError && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">
                {deleteMutation.error?.response?.data?.message ||
                  'Cannot delete category. It may have associated transactions.'}
              </p>
            </div>
          )}
          <div className="flex items-center justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setDeletingCategory(null)}
              disabled={deleteMutation.isPending}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={confirmDelete}
              loading={deleteMutation.isPending}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CategoryList;
