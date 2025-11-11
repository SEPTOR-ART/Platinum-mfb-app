import { useState } from 'react';
import * as billService from '../services/billService';
import { handleApiError, showError } from '../utils/errorHandler';

export const useBills = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Get bill payment categories
   */
  const getCategories = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await billService.getCategories();
      setIsLoading(false);
      return response.data.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      setError(errorMessage);
      setIsLoading(false);
      showError(errorMessage);
      throw error;
    }
  };

  /**
   * Get billers by category
   * @param {string} category - Bill category
   */
  const getBillers = async (category) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await billService.getBillers(category);
      setIsLoading(false);
      return response.data.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      setError(errorMessage);
      setIsLoading(false);
      showError(errorMessage);
      throw error;
    }
  };

  /**
   * Validate customer details for bill payment
   * @param {Object} data - Customer validation data
   */
  const validateCustomer = async (data) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await billService.validateCustomer(data);
      setIsLoading(false);
      return response.data.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      setError(errorMessage);
      setIsLoading(false);
      showError(errorMessage);
      throw error;
    }
  };

  /**
   * Process a bill payment
   * @param {Object} paymentData - Payment data
   */
  const processPayment = async (paymentData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await billService.processPayment(paymentData);
      setIsLoading(false);
      return response.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      setError(errorMessage);
      setIsLoading(false);
      showError(errorMessage);
      throw error;
    }
  };

  return {
    loading: isLoading,
    error,
    getCategories,
    getBillers,
    validateCustomer,
    processPayment,
  };
};