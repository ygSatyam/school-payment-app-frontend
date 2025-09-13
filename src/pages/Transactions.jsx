import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Sidebar from '../components/Layout/Sidebar';
import TransactionTable from '../components/TransactionTable';
import StatusFilter from '../components/StatusFilter';
import Pagination from '../components/Pagination';
import SearchBar from '../components/SearchBar';
import { useTransactions } from '../hooks/useTransactions';

const Transactions = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortField, setSortField] = useState(searchParams.get('sort') || 'payment_time');
  const [sortOrder, setSortOrder] = useState(searchParams.get('order') || 'desc');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  
  const { transactions, loading, error, pagination, fetchTransactions } = useTransactions();

  const handleSort = (field, order) => {
    setSortField(field);
    setSortOrder(order);
    
    // Update URL params
    const params = new URLSearchParams(searchParams);
    params.set('sort', field);
    params.set('order', order);
    setSearchParams(params);
    
    fetchTransactions({ 
      page: pagination.page, 
      limit: pagination.limit, 
      sort: field, 
      order,
      search: searchQuery 
    });
  };

  const handlePageChange = (page) => {
    fetchTransactions({ 
      page, 
      limit: pagination.limit, 
      sort: sortField, 
      order: sortOrder,
      search: searchQuery 
    });
  };

  const handleFilter = (filters) => {
    fetchTransactions({ 
      page: 1, 
      limit: pagination.limit, 
      sort: sortField, 
      order: sortOrder,
      search: searchQuery,
      ...filters 
    });
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    
    // Update URL params
    const params = new URLSearchParams(searchParams);
    if (query) {
      params.set('search', query);
    } else {
      params.delete('search');
    }
    setSearchParams(params);
    
    fetchTransactions({ 
      page: 1, 
      limit: pagination.limit, 
      sort: sortField, 
      order: sortOrder,
      search: query 
    });
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden md:ml-64">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              All Transactions
            </h1>
            <SearchBar 
              onSearch={handleSearch} 
              placeholder="Search by Collect ID, School ID, or Custom Order ID..."
            />
          </div>

          <StatusFilter onFilter={handleFilter} />

          {error && (
            <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-400 px-4 py-3 rounded mb-6" role="alert">
              {error}
            </div>
          )}

          <TransactionTable
            transactions={transactions}
            onSort={handleSort}
            sortField={sortField}
            sortOrder={sortOrder}
            loading={loading}
          />

          <Pagination
            pagination={pagination}
            onPageChange={handlePageChange}
          />
        </main>
      </div>
    </div>
  );
};

export default Transactions;