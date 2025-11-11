import axios from 'axios';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: 'http://localhost:3000/api/v1', // This will be updated with actual backend URL
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken'); // Or use secure storage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      // Redirect to login or refresh token
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  register: (userData) => apiClient.post('/auth/register', userData),
  login: (credentials) => apiClient.post('/auth/login', credentials),
  refreshToken: (refreshToken) => apiClient.post('/auth/refresh-token', { refreshToken }),
  verifyPhone: (phone, otp) => apiClient.post('/auth/verify-phone', { phone, otp }),
  verifyEmail: (email, otp) => apiClient.post('/auth/verify-email', { email, otp }),
  validateBVN: (bvn) => apiClient.post('/auth/validate-bvn', { bvn }),
  forgotPassword: (email) => apiClient.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => apiClient.post('/auth/reset-password', { token, password }),
};

// Account endpoints
export const accountAPI = {
  getAccounts: () => apiClient.get('/accounts'),
  getAccount: (accountId) => apiClient.get(`/accounts/${accountId}`),
  createAccount: (accountData) => apiClient.post('/accounts/create', accountData),
};

// Transaction endpoints
export const transactionAPI = {
  transfer: (transferData) => apiClient.post('/transfers', transferData),
  getTransactions: () => apiClient.get('/transactions'),
  getTransaction: (transactionId) => apiClient.get(`/transactions/${transactionId}`),
  validateAccount: (accountNumber, bankCode) => apiClient.get(`/transfers/validate-account?accountNumber=${accountNumber}&bankCode=${bankCode}`),
};

// Bill payment endpoints
export const billAPI = {
  getCategories: () => apiClient.get('/bills/categories'),
  getBillers: (category) => apiClient.get(`/bills/billers/${category}`),
  validateCustomer: (billerId, customerId) => apiClient.post('/bills/validate-customer', { billerId, customerId }),
  payBill: (paymentData) => apiClient.post('/bills/pay', paymentData),
};

// Card endpoints
export const cardAPI = {
  getCards: () => apiClient.get('/cards'),
  requestCard: (cardData) => apiClient.post('/cards/request', cardData),
  activateCard: (cardId) => apiClient.post(`/cards/${cardId}/activate`),
  blockCard: (cardId) => apiClient.post(`/cards/${cardId}/block`),
};

export default apiClient;