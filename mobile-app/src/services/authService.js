import axios from 'axios';
import API_CONFIG from '../config/api';

const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS,
});

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @returns {Promise} Axios promise
 */
export const register = (userData) => {
  return apiClient.post('/auth/register', userData);
};

/**
 * Login user
 * @param {Object} credentials - User login credentials
 * @returns {Promise} Axios promise
 */
export const login = (credentials) => {
  return apiClient.post('/auth/login', credentials);
};

/**
 * Verify phone number with OTP
 * @param {Object} data - Phone verification data
 * @returns {Promise} Axios promise
 */
export const verifyPhone = (data) => {
  return apiClient.post('/auth/verify-phone', data);
};

/**
 * Verify email with OTP
 * @param {Object} data - Email verification data
 * @returns {Promise} Axios promise
 */
export const verifyEmail = (data) => {
  return apiClient.post('/auth/verify-email', data);
};

/**
 * Validate BVN through NIBSS
 * @param {Object} data - BVN validation data
 * @returns {Promise} Axios promise
 */
export const validateBVN = (data) => {
  return apiClient.post('/auth/validate-bvn', data);
};

/**
 * Refresh access token
 * @param {Object} data - Refresh token data
 * @returns {Promise} Axios promise
 */
export const refreshToken = (data) => {
  return apiClient.post('/auth/refresh-token', data);
};

/**
 * Request password reset
 * @param {Object} data - Password reset request data
 * @returns {Promise} Axios promise
 */
export const forgotPassword = (data) => {
  return apiClient.post('/auth/forgot-password', data);
};

/**
 * Reset password with token
 * @param {Object} data - Password reset data
 * @returns {Promise} Axios promise
 */
export const resetPassword = (data) => {
  return apiClient.post('/auth/reset-password', data);
};