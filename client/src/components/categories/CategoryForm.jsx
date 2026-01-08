import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Input from '../common/Input';
import Button from '../common/Button';
import * as Icons from 'lucide-react';

// Validation schema
const categorySchema = z.object({
  name: z.string().min(1, 'Category name is required').max(50, 'Name must be less than 50 characters'),
  type: z.enum(['income', 'expense'], {
    required_error: 'Please select a category type',
  }),
  color: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, 'Please select a valid color'),
  icon: z.string().min(1, 'Please select an icon'),
});

// Predefined color palette
const COLORS = [
  '#EF4444', '#F87171', '#F59E0B', '#FBBF24', '#FDE047',
  '#84CC16', '#10B981', '#34D399', '#14B8A6', '#06B6D4',
  '#3B82F6', '#6366F1', '#8B5CF6', '#A855F7', '#EC4899',
  '#F43F5E', '#6B7280', '#1F2937',
];

// Popular icons for categories
const POPULAR_ICONS = [
  'DollarSign', 'Wallet', 'TrendingUp', 'Briefcase', 'PiggyBank',
  'ShoppingCart', 'Coffee', 'Car', 'Home', 'Zap',
  'Film', 'ShoppingBag', 'Heart', 'Utensils', 'Plane',
  'Book', 'Music', 'Gamepad2', 'Dumbbell', 'GraduationCap',
];

const CategoryForm = ({ initialData, onSubmit, onCancel, isSubmitting }) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: initialData?.name || '',
      type: initialData?.type || 'expense',
      color: initialData?.color || COLORS[0],
      icon: initialData?.icon || 'Circle',
    },
  });

  const selectedColor = watch('color');
  const selectedIcon = watch('icon');

  const handleFormSubmit = (data) => {
    onSubmit(data);
  };

  // Get icon component
  const IconComponent = Icons[selectedIcon] || Icons.Circle;

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
      {/* Category Name */}
      <Input
        label="Category Name"
        placeholder="e.g., Groceries, Rent, Salary"
        error={errors.name?.message}
        {...register('name')}
        required
      />

      {/* Category Type */}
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

      {/* Color Picker */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Color <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-9 gap-2">
          {COLORS.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setValue('color', color)}
              className={`w-8 h-8 rounded-lg transition-all ${
                selectedColor === color
                  ? 'ring-2 ring-offset-2 ring-blue-500 scale-110'
                  : 'hover:scale-105'
              }`}
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
        {errors.color && (
          <p className="mt-1 text-sm text-red-600">{errors.color.message}</p>
        )}
      </div>

      {/* Icon Picker */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Icon <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-10 gap-2">
          {POPULAR_ICONS.map((iconName) => {
            const Icon = Icons[iconName] || Icons.Circle;
            return (
              <button
                key={iconName}
                type="button"
                onClick={() => setValue('icon', iconName)}
                className={`p-2 rounded-lg border-2 transition-all ${
                  selectedIcon === iconName
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                title={iconName}
              >
                <Icon className="w-5 h-5 text-gray-700" />
              </button>
            );
          })}
        </div>
        {errors.icon && (
          <p className="mt-1 text-sm text-red-600">{errors.icon.message}</p>
        )}
      </div>

      {/* Preview */}
      <div className="bg-gray-50 rounded-lg p-4">
        <p className="text-sm font-medium text-gray-700 mb-2">Preview</p>
        <div className="flex items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 text-sm rounded-full font-medium"
            style={{
              backgroundColor: `${selectedColor}20`,
              color: selectedColor,
            }}
          >
            <IconComponent className="w-4 h-4" />
            <span>{watch('name') || 'Category Name'}</span>
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={isSubmitting}>
          {initialData ? 'Update' : 'Create'} Category
        </Button>
      </div>
    </form>
  );
};

export default CategoryForm;
