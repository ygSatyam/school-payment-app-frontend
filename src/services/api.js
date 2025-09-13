import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add a request interceptor to include the auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle common errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
};

export const transactionsAPI = {
  getAll: (params = {}) => api.get('/transactions', { params }),
  getBySchool: (schoolId, params = {}) => api.get(`/transactions/school/${schoolId}`, { params }),
  getStatus: (customOrderId) => api.get(`/transaction-status/${customOrderId}`),
};

export const paymentsAPI = {
  create: (data) => api.post('/payments/create-payment', data),
  checkStatus: (customOrderId) => api.get(`/payments/check-status/${customOrderId}`),
};

export default api;