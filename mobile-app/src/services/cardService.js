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
 * Get all cards for the authenticated user
 * @returns {Promise} Axios promise
 */
export const getCards = () => {
  return apiClient.get('/cards');
};

/**
 * Request a new ATM card
 * @param {Object} cardData - Card request data
 * @returns {Promise} Axios promise
 */
export const requestCard = (cardData) => {
  return apiClient.post('/cards/request', cardData);
};

/**
 * Activate an ATM card
 * @param {string} cardId - Card ID
 * @param {Object} data - Activation data
 * @returns {Promise} Axios promise
 */
export const activateCard = (cardId, data) => {
  return apiClient.post(`/cards/${cardId}/activate`, data);
};

/**
 * Block an ATM card
 * @param {string} cardId - Card ID
 * @returns {Promise} Axios promise
 */
export const blockCard = (cardId) => {
  return apiClient.post(`/cards/${cardId}/block`);
};

/**
 * Unblock an ATM card
 * @param {string} cardId - Card ID
 * @returns {Promise} Axios promise
 */
export const unblockCard = (cardId) => {
  return apiClient.post(`/cards/${cardId}/unblock`);
};