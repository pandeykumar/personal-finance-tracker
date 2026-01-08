import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Input from '../common/Input';
import Button from '../common/Button';
import { useCategories } from '../../hooks/useCategories';
import { getTodayDate } from '../../utils/formatters';
import { TRANSACTION_TYPES } from '../../utils/constants';

// Validation schema
const transactionSchema = z.object({
  type: z.enum(['income', 'expense'], {
    required_error: 'Please select a transaction type',
  }),
  amount: z.string().min(1, 'Amount is required').transform((val) => {
    const num = parseFloat(val);
    if (isNaN(num) || num <= 0) {
      throw new Error('Amount must be a positive number');
    }
    return num;
  }),
  categoryId: z.string().min(1, 'Please select a category').transform((val) => parseInt(val)),
  description: z.string().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'),
});

const TransactionForm = ({ initialData, onSubmit, onCancel, isSubmitting }) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      type: initialData?.type || 'expense',
      amount: initialData?.amount || '',
      categoryId: initialData?.category_id?.toString() || '',
      description: initialData?.description || '',
      date: initialData?.date || getTodayDate(),
    },
  });

  const selectedType = watch('type');
  const { data: categories, isLoading: categoriesLoading } = useCategories();

  // Filter categories based on selected type
  const filteredCategories = categories?.filter((cat) => cat.type === selectedType) || [];

  // Reset category when type changes
  useEffect(() => {
    if (selectedType !== initialData?.type) {
      setValue('categoryId', '');
    }
  }, [selectedType, initialData?.type, setValue]);

  const handleFormSubmit = (data) => {
    onSubmit(data);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Transaction Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Type <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="relative flex items-center justify-center px-4 py-3 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
            <input
              type="radio"
              value="expense"
              {...register('type')}
              className="sr-only peer"
            />
            <span className="text-sm font-medium text-gray-700 peer-checked:text-red-700">
              💸 Expense
            </span>
            <div className="absolute inset-0 border-2 border-transparent peer-checked:border-red-500 rounded-lg pointer-events-none"></div>
          </label>
          <label className="relative flex items-center justify-center px-4 py-3 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
            <input
              type="radio"
              value="income"
              {...register('type')}
              className="sr-only peer"
            />
            <span className="text-sm font-medium text-gray-700 peer-checked:text-green-700">
              💰 Income
            </span>
            <div className="absolute inset-0 border-2 border-transparent peer-checked:border-green-500 rounded-lg pointer-events-none"></div>
          </label>
        </div>
        {errors.type && (
          <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
        )}
      </div>

      {/* Amount */}
      <Input
        label="Amount"
        type="number"
        step="0.01"
        placeholder="0.00"
        error={errors.amount?.message}
        {...register('amount')}
        required
      />

      {/* Category */}
      <div>
        <label htmlFor="categoryId" className="block text-sm font-medium text-gray-700 mb-1">
          Category <span className="text-red-500">*</span>
        </label>
        <select
          id="categoryId"
          {...register('categoryId')}
          className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          disabled={categoriesLoading}
        >
          <option value="">
            {categoriesLoading ? 'Loading categories...' : 'Select a category'}
          </option>
          {filteredCategories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {errors.categoryId && (
          <p className="mt-1 text-sm text-red-600">{errors.categoryId.message}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          id="description"
          rows="3"
          placeholder="Optional notes about this transaction"
          {...register('description')}
          className="block w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
        {errors.description && (
          <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
        )}
      </div>

      {/* Date */}
      <Input
        label="Date"
        type="date"
        error={errors.date?.message}
        {...register('date')}
        required
      />

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={isSubmitting}>
          {initialData ? 'Update' : 'Add'} Transaction
        </Button>
      </div>
    </form>
  );
};

export default TransactionForm;
