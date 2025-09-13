import React, { useState } from 'react';
import Header from '../components/Layout/Header';
import Sidebar from '../components/Layout/Sidebar';
import { transactionsAPI } from '../services/api';
import { CheckCircle, XCircle, Clock, HelpCircle } from 'lucide-react';
import { TRANSACTION_STATUS } from '../utils/constants';

const statusIcons = {
  [TRANSACTION_STATUS.SUCCESS]: CheckCircle,
  [TRANSACTION_STATUS.PENDING]: Clock,
  [TRANSACTION_STATUS.FAILED]: XCircle,
};

const statusColors = {
  [TRANSACTION_STATUS.SUCCESS]: 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/30',
  [TRANSACTION_STATUS.PENDING]: 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/30',
  [TRANSACTION_STATUS.FAILED]: 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/30',
};

const CheckStatus = () => {
  const [customOrderId, setCustomOrderId] = useState('');
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheckStatus = async (e) => {
    e.preventDefault();
    if (!customOrderId.trim()) return;

    setLoading(true);
    setError('');
    setTransaction(null);

    try {
      const response = await transactionsAPI.getStatus(customOrderId);
      setTransaction(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to check transaction status');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden md:ml-64">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
            Check Transaction Status
          </h1>

          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleCheckStatus} className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-6">
              <div className="mb-4">
                <label htmlFor="customOrderId" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Custom Order ID
                </label>
                <input
                  type="text"
                  id="customOrderId"
                  value={customOrderId}
                  onChange={(e) => setCustomOrderId(e.target.value)}
                  placeholder="Enter custom order ID"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 dark:focus:ring-offset-gray-800"
              >
                {loading ? 'Checking...' : 'Check Status'}
              </button>
            </form>

            {error && (
              <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-400 px-4 py-3 rounded mb-6" role="alert">
                {error}
              </div>
            )}

            {transaction && (
              <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Transaction Details</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</h3>
                    {transaction.status && statusIcons[transaction.status] ? (
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mt-1 ${statusColors[transaction.status]}`}>
                        {React.createElement(statusIcons[transaction.status], { className: "w-4 h-4 mr-1" })}
                        {transaction.status}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-900 dark:text-white mt-1">{transaction.status || 'Unknown'}</p>
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Order Amount</h3>
                    <p className="text-sm text-gray-900 dark:text-white mt-1">
                      {formatCurrency(transaction.order_amount)}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Transaction Amount</h3>
                    <p className="text-sm text-gray-900 dark:text-white mt-1">
                      {formatCurrency(transaction.transaction_amount)}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Payment Mode</h3>
                    <p className="text-sm text-gray-900 dark:text-white mt-1">
                      {transaction.payment_mode || 'N/A'}
                    </p>
                  </div>

                  {transaction.payment_time && (
                    <div className="md:col-span-2">
                      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Payment Time</h3>
                      <p className="text-sm text-gray-900 dark:text-white mt-1">
                        {formatDate(transaction.payment_time)}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default CheckStatus;