import { useState } from 'react';
import * as cardService from '../services/cardService';
import { handleApiError, showError } from '../utils/errorHandler';

export const useCards = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Get all cards for the authenticated user
   */
  const getCards = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await cardService.getCards();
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
   * Request a new ATM card
   * @param {Object} cardData - Card request data
   */
  const requestCard = async (cardData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await cardService.requestCard(cardData);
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

  /**
   * Activate an ATM card
   * @param {string} cardId - Card ID
   * @param {Object} data - Activation data
   */
  const activateCard = async (cardId, data) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await cardService.activateCard(cardId, data);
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

  /**
   * Block an ATM card
   * @param {string} cardId - Card ID
   */
  const blockCard = async (cardId) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await cardService.blockCard(cardId);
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

  /**
   * Unblock an ATM card
   * @param {string} cardId - Card ID
   */
  const unblockCard = async (cardId) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await cardService.unblockCard(cardId);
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
    getCards,
    requestCard,
    activateCard,
    blockCard,
    unblockCard,
  };
};