import { useState, useEffect } from 'react';
import { transactionsAPI } from '../services/api';

export const useTransactions = (schoolId = null) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  });

  const fetchTransactions = async (params = {}) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = schoolId 
        ? await transactionsAPI.getBySchool(schoolId, params)
        : await transactionsAPI.getAll(params);
      
      setTransactions(response.data.transactions);
      setPagination(response.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [schoolId]);

  return {
    transactions,
    loading,
    error,
    pagination,
    fetchTransactions,
  };
};