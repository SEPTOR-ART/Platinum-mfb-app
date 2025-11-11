import axios from 'axios';
import API_CONFIG from '../config/api';

const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS,
});

// Add a request interceptor to include auth token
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

/**
 * Get bill payment categories
 * @returns {Promise} Axios promise
 */
export const getCategories = () => {
  return apiClient.get('/bills/categories');
};

/**
 * Get billers by category
 * @param {string} category - Bill category
 * @returns {Promise} Axios promise
 */
export const getBillers = (category) => {
  return apiClient.get(`/bills/billers/${category}`);
};

/**
 * Validate customer details for bill payment
 * @param {Object} data - Customer validation data
 * @returns {Promise} Axios promise
 */
export const validateCustomer = (data) => {
  return apiClient.post('/bills/validate-customer', data);
};

/**
 * Process a bill payment
 * @param {Object} paymentData - Payment data
 * @returns {Promise} Axios promise
 */
export const processPayment = (paymentData) => {
  return apiClient.post('/bills/pay', paymentData);
};