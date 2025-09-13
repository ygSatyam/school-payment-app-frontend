import { useState } from 'react';
import Header from '../components/Layout/Header';
import Sidebar from '../components/Layout/Sidebar';
import { 
  CreditCard, 
  CheckCircle, 
  XCircle, 
  Clock,
  TrendingUp 
} from 'lucide-react';
import { useTransactions } from '../hooks/useTransactions';
import { TRANSACTION_STATUS } from '../utils/constants';

const Dashboard = () => {
  const { transactions, loading } = useTransactions();
  const [stats, setStats] = useState({
    total: 0,
    success: 0,
    pending: 0,
    failed: 0,
    revenue: 0,
  });

  // Calculate stats when transactions change
  useState(() => {
    if (transactions.length > 0) {
      const successCount = transactions.filter(
        t => t.status === TRANSACTION_STATUS.SUCCESS
      ).length;
      
      const pendingCount = transactions.filter(
        t => t.status === TRANSACTION_STATUS.PENDING
      ).length;
      
      const failedCount = transactions.filter(
        t => t.status === TRANSACTION_STATUS.FAILED
      ).length;
      
      const revenue = transactions
        .filter(t => t.status === TRANSACTION_STATUS.SUCCESS)
        .reduce((sum, t) => sum + (t.transaction_amount || 0), 0);
      
      setStats({
        total: transactions.length,
        success: successCount,
        pending: pendingCount,
        failed: failedCount,
        revenue,
      });
    }
  }, [transactions]);

  const statCards = [
    {
      title: 'Total Transactions',
      value: stats.total,
      icon: CreditCard,
      color: 'bg-blue-500',
    },
    {
      title: 'Successful',
      value: stats.success,
      icon: CheckCircle,
      color: 'bg-green-500',
    },
    {
      title: 'Pending',
      value: stats.pending,
      icon: Clock,
      color: 'bg-yellow-500',
    },
    {
      title: 'Failed',
      value: stats.failed,
      icon: XCircle,
      color: 'bg-red-500',
    },
    {
      title: 'Total Revenue',
      value: `₹${stats.revenue.toLocaleString()}`,
      icon: TrendingUp,
      color: 'bg-indigo-500',
    },
  ];

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden md:ml-64">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Dashboard
          </h1>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
            {statCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow p-6"
                >
                  <div className="flex items-center">
                    <div className={`p-3 rounded-full ${card.color} bg-opacity-10`}>
                      <Icon className={`h-6 w-6 ${card.color.replace('bg-', 'text-')}`} />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {card.title}
                      </p>
                      <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                        {card.value}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recent Transactions */}
          <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              Recent Transactions
            </h2>
            {loading ? (
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-3"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-3"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
              </div>
            ) : transactions.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No transactions yet</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead>
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        ID
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {transactions.slice(0, 5).map((transaction) => (
                      <tr key={transaction._id}>
                        <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                          {transaction.custom_order_id}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                          ₹{transaction.transaction_amount}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            transaction.status === TRANSACTION_STATUS.SUCCESS
                              ? 'text-green-800 bg-green-100 dark:text-green-300 dark:bg-green-900/30'
                              : transaction.status === TRANSACTION_STATUS.PENDING
                              ? 'text-yellow-800 bg-yellow-100 dark:text-yellow-300 dark:bg-yellow-900/30'
                              : 'text-red-800 bg-red-100 dark:text-red-300 dark:bg-red-900/30'
                          }`}>
                            {transaction.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
                          {new Date(transaction.payment_time).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;