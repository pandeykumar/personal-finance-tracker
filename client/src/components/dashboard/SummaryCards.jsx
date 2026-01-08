import { TrendingUp, TrendingDown, Wallet, Receipt } from 'lucide-react';
import Card from '../common/Card';
import SummaryCardSkeleton from '../common/SummaryCardSkeleton';
import { formatCurrency } from '../../utils/formatters';

const SummaryCards = ({ stats, isLoading }) => {
  const cards = [
    {
      title: 'Total Income',
      value: stats?.totalIncome || 0,
      icon: TrendingUp,
      bgColor: 'bg-green-100',
      iconColor: 'text-green-600',
      textColor: 'text-green-600',
    },
    {
      title: 'Total Expenses',
      value: stats?.totalExpenses || 0,
      icon: TrendingDown,
      bgColor: 'bg-red-100',
      iconColor: 'text-red-600',
      textColor: 'text-red-600',
    },
    {
      title: 'Net Savings',
      value: stats?.netIncome || 0,
      icon: Wallet,
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-600',
      textColor: 'text-blue-600',
    },
    {
      title: 'Transactions',
      value: stats?.transactionCount || 0,
      icon: Receipt,
      bgColor: 'bg-purple-100',
      iconColor: 'text-purple-600',
      textColor: 'text-purple-600',
      isCount: true,
    },
  ];

  if (isLoading) {
    return <SummaryCardSkeleton />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <Card key={index} padding="normal" hover>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{card.title}</p>
              <p className={`mt-2 text-3xl font-bold ${card.textColor}`}>
                {card.isCount ? card.value : formatCurrency(card.value)}
              </p>
            </div>
            <div className={`p-3 ${card.bgColor} rounded-full`}>
              <card.icon className={`h-6 w-6 ${card.iconColor}`} />
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default SummaryCards;
