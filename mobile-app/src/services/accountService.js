import axios from 'axios';
import API_CONFIG from '../config/api';

const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS,
});

/**
 * Get user accounts
 * @returns {Promise} Axios promise
 */
export const getAccounts = () => {
  return apiClient.get('/accounts');
};

/**
 * Get account by ID
 * @param {string} accountId - Account ID
 * @returns {Promise} Axios promise
 */
export const getAccountById = (accountId) => {
  return apiClient.get(`/accounts/${accountId}`);
};

/**
 * Get account transactions
 * @param {string} accountId - Account ID
 * @param {Object} params - Query parameters
 * @returns {Promise} Axios promise
 */
export const getTransactions = (accountId, params = {}) => {
  return apiClient.get(`/accounts/${accountId}/transactions`, { params });
};

/**
 * Transfer funds between accounts
 * @param {Object} transferData - Transfer data
 * @returns {Promise} Axios promise
 */
export const transferFunds = (transferData) => {
  return apiClient.post('/transfers', transferData);
};

/**
 * Get transfer by ID
 * @param {string} transferId - Transfer ID
 * @returns {Promise} Axios promise
 */
export const getTransferById = (transferId) => {
  return apiClient.get(`/transfers/${transferId}`);
};

/**
 * Get all transfers for user
 * @returns {Promise} Axios promise
 */
export const getTransfers = () => {
  return apiClient.get('/transfers');
};

/**
 * Pay a bill
 * @param {Object} billData - Bill payment data
 * @returns {Promise} Axios promise
 */
export const payBill = (billData) => {
  return apiClient.post('/bills/pay', billData);
};

/**
 * Get bill payment by ID
 * @param {string} billId - Bill payment ID
 * @returns {Promise} Axios promise
 */
export const getBillPaymentById = (billId) => {
  return apiClient.get(`/bills/${billId}`);
};

/**
 * Get all bill payments for user
 * @returns {Promise} Axios promise
 */
export const getBillPayments = () => {
  return apiClient.get('/bills');
};

/**
 * Get user cards
 * @returns {Promise} Axios promise
 */
export const getCards = () => {
  return apiClient.get('/cards');
};

/**
 * Get card by ID
 * @param {string} cardId - Card ID
 * @returns {Promise} Axios promise
 */
export const getCardById = (cardId) => {
  return apiClient.get(`/cards/${cardId}`);
};

/**
 * Block a card
 * @param {string} cardId - Card ID
 * @returns {Promise} Axios promise
 */
export const blockCard = (cardId) => {
  return apiClient.post(`/cards/${cardId}/block`);
};

/**
 * Unblock a card
 * @param {string} cardId - Card ID
 * @returns {Promise} Axios promise
 */
export const unblockCard = (cardId) => {
  return apiClient.post(`/cards/${cardId}/unblock`);
};

/**
 * Request a new card
 * @param {Object} cardData - Card request data
 * @returns {Promise} Axios promise
 */
export const requestCard = (cardData) => {
  return apiClient.post('/cards/request', cardData);
};