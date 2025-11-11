import axios from 'axios';
import API_CONFIG from '../config/api';
import { getAccessToken } from './secureStorage';
import { logApiRequest, logApiResponse, logApiError } from './logger';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: API_CONFIG.HEADERS,
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  async (config) => {
    // Log the request
    logApiRequest(config.method.toUpperCase(), config.url, config.data);
    
    // Add auth token if available
    const token = await getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle responses and errors
apiClient.interceptors.response.use(
  (response) => {
    // Log the response
    logApiResponse(response.config.method.toUpperCase(), response.config.url, response.data);
    return response;
  },
  (error) => {
    // Log the error
    if (error.response) {
      logApiError(error.response.config.method.toUpperCase(), error.response.config.url, {
        status: error.response.status,
        data: error.response.data,
      });
    } else {
      logApiError('UNKNOWN', 'UNKNOWN', error.message);
    }
    
    return Promise.reject(error);
  }
);

/**
 * Make a GET request
 * @param {string} url - Request URL
 * @param {Object} params - Request parameters
 * @returns {Promise} Axios promise
 */
export const get = (url, params = {}) => {
  return apiClient.get(url, { params });
};

/**
 * Make a POST request
 * @param {string} url - Request URL
 * @param {Object} data - Request data
 * @returns {Promise} Axios promise
 */
export const post = (url, data = {}) => {
  return apiClient.post(url, data);
};

/**
 * Make a PUT request
 * @param {string} url - Request URL
 * @param {Object} data - Request data
 * @returns {Promise} Axios promise
 */
export const put = (url, data = {}) => {
  return apiClient.put(url, data);
};

/**
 * Make a DELETE request
 * @param {string} url - Request URL
 * @returns {Promise} Axios promise
 */
export const del = (url) => {
  return apiClient.delete(url);
};

/**
 * Make a PATCH request
 * @param {string} url - Request URL
 * @param {Object} data - Request data
 * @returns {Promise} Axios promise
 */
export const patch = (url, data = {}) => {
  return apiClient.patch(url, data);
};

export default apiClient;