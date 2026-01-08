import CategoryBadge from '../transactions/CategoryBadge';
import ChartSkeleton from '../common/ChartSkeleton';
import { formatCurrency, formatPercentage } from '../../utils/formatters';

const CategoryBreakdown = ({ data, isLoading, type = 'expense' }) => {
  if (isLoading) {
    return <ChartSkeleton height="256px" />;
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">
          No {type} data available
        </p>
      </div>
    );
  }

  // Sort by total amount and take top 5
  const topCategories = [...data]
    .sort((a, b) => b.total - a.total)
    .slice(0, 5);

  return (
    <div className="space-y-4">
      {topCategories.map((category, index) => (
        <div key={category.categoryId} className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-500 w-6 ml-4">
                #{index + 1}
              </span>
              <CategoryBadge
                category={{
                  name: category.categoryName,
                  color: category.color,
                  icon: category.icon,
                }}
                size="sm"
              />
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">
                {formatCurrency(category.total)}
              </p>
              <p className="text-xs text-gray-500">
                {formatPercentage(category.percentage)}
              </p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${category.percentage}%`,
                backgroundColor: category.color,
              }}
            />
          </div>
        </div>
      ))}

      {data.length > 5 && (
        <p className="text-xs text-gray-500 text-center pt-2">
          Showing top 5 of {data.length} categories
        </p>
      )}
    </div>
  );
};

export default CategoryBreakdown;
