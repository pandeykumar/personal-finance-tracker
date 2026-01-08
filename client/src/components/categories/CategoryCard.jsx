import { Pencil, Trash2 } from 'lucide-react';
import * as Icons from 'lucide-react';
import Card from '../common/Card';

const CategoryCard = ({ category, onEdit, onDelete }) => {
  const IconComponent = Icons[category.icon] || Icons.Circle;
  const isIncome = category.type === 'income';

  return (
    <Card padding="normal" hover className="transition-all">
      <div className="flex items-center justify-between">
        {/* Left side: Icon and name */}
        <div className="flex items-center gap-3">
          <div
            className="p-3 rounded-lg"
            style={{ backgroundColor: `${category.color}20` }}
          >
            <IconComponent className="w-6 h-6" style={{ color: category.color }} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{category.name}</h3>
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                isIncome
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {isIncome ? 'Income' : 'Expense'}
            </span>
          </div>
        </div>

        {/* Right side: Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(category)}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit category"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(category)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete category"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </Card>
  );
};

export default CategoryCard;
