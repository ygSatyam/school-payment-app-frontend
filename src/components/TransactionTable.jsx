import { useState } from 'react';
import { 
  ArrowUpDown, 
  ArrowUp, 
  ArrowDown, 
  CheckCircle, 
  Clock, 
  XCircle, 
  HelpCircle 
} from 'lucide-react';
import { TRANSACTION_STATUS } from '../utils/constants';

const statusIcons = {
  [TRANSACTION_STATUS.SUCCESS]: CheckCircle,
  [TRANSACTION_STATUS.PENDING]: Clock,
  [TRANSACTION_STATUS.FAILED]: XCircle,
  [TRANSACTION_STATUS.INITIATED]: HelpCircle,
};

const statusColors = {
  [TRANSACTION_STATUS.SUCCESS]: 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30',
  [TRANSACTION_STATUS.PENDING]: 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/30',
  [TRANSACTION_STATUS.FAILED]: 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30',
  [TRANSACTION_STATUS.INITIATED]: 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/30',
};

const TransactionTable = ({ 
  transactions, 
  onSort, 
  sortField, 
  sortOrder,
  loading 
}) => {
  const [hoveredRow, setHoveredRow] = useState(null);

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
        <div className="animate-pulse">
          <div className="h-12 bg-gray-200 dark:bg-gray-700"></div>
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 border-t border-gray-200 dark:border-gray-700">
              <div className="h-full bg-gray-100 dark:bg-gray-700"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden p-8 text-center">
        <p className="text-gray-500 dark:text-gray-400">No transactions found</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const handleSort = (field) => {
    const order = sortField === field && sortOrder === 'asc' ? 'desc' : 'asc';
    onSort(field, order);
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <ArrowUpDown className="h-4 w-4" />;
    return sortOrder === 'asc' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />;
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              {[
                { key: 'collect_id', label: 'Collect ID' },
                { key: 'school_id', label: 'School ID' },
                { key: 'gateway', label: 'Gateway' },
                { key: 'order_amount', label: 'Order Amount' },
                { key: 'transaction_amount', label: 'Transaction Amount' },
                { key: 'status', label: 'Status' },
                { key: 'custom_order_id', label: 'Custom Order ID' },
                { key: 'payment_time', label: 'Payment Time' },
              ].map(({ key, label }) => (
                <th
                  key={key}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort(key)}
                >
                  <div className="flex items-center space-x-1">
                    <span>{label}</span>
                    <SortIcon field={key} />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {transactions.map((transaction, index) => {
              const StatusIcon = statusIcons[transaction.status] || HelpCircle;
              
              return (
                <tr
                  key={transaction._id || index}
                  className={`table-row-hover ${
                    hoveredRow === index 
                      ? 'bg-gray-50 dark:bg-gray-750 transform scale-105' 
                      : 'bg-white dark:bg-gray-800'
                  } transition-all duration-200`}
                  onMouseEnter={() => setHoveredRow(index)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {transaction.collect_id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {transaction.school_id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {transaction.gateway}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {formatCurrency(transaction.order_amount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {formatCurrency(transaction.transaction_amount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[transaction.status]}`}>
                      <StatusIcon className="w-4 h-4 mr-1" />
                      {transaction.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {transaction.custom_order_id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {transaction.payment_time ? formatDate(transaction.payment_time) : 'N/A'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;