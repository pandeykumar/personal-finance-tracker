import { Pencil, Trash2 } from 'lucide-react';
import CategoryBadge from './CategoryBadge';
import { formatCurrency, formatDateRelative } from '../../utils/formatters';
import clsx from 'clsx';

const TransactionItem = ({ transaction, onEdit, onDelete }) => {
  const isIncome = transaction.type === 'income';

  return (
    <div className="flex items-center justify-between p-4 hover:bg-gray-50 transition-all duration-200 border-b border-gray-100 last:border-b-0 animate-fade-in group">
      {/* Left side: Category and description */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <CategoryBadge
            category={{
              name: transaction.category_name,
              color: transaction.category_color,
              icon: transaction.category_icon,
            }}
            size="sm"
          />
          <span className="text-xs text-gray-500">
            {formatDateRelative(transaction.date)}
          </span>
        </div>
        {transaction.description && (
          <p className="text-sm text-gray-600 truncate">{transaction.description}</p>
        )}
      </div>

      {/* Right side: Amount and actions */}
      <div className="flex items-center gap-4 ml-4">
        <span
          className={clsx(
            'text-lg font-semibold',
            isIncome ? 'text-green-600' : 'text-red-600'
          )}
        >
          {isIncome ? '+' : '-'}
          {formatCurrency(transaction.amount)}
        </span>

        {/* Action buttons */}
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(transaction)}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all hover:scale-110 active:scale-95"
            title="Edit transaction"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(transaction)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all hover:scale-110 active:scale-95"
            title="Delete transaction"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionItem;
