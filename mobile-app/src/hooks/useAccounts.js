import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as accountService from '../services/accountService';
import { 
  fetchAccountsStart, 
  fetchAccountsSuccess, 
  fetchAccountsFailure,
  fetchTransactionsStart,
  fetchTransactionsSuccess,
  fetchTransactionsFailure
} from '../store/accountSlice';
import { handleApiError, showError } from '../utils/errorHandler';

export const useAccounts = () => {
  const dispatch = useDispatch();
  const { accounts, transactions, loading, error } = useSelector(state => state.accounts);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Fetch all accounts for the authenticated user
   */
  const fetchAccounts = async () => {
    dispatch(fetchAccountsStart());
    try {
      const response = await accountService.getAccounts();
      dispatch(fetchAccountsSuccess(response.data.accounts || response.data));
      return response.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      dispatch(fetchAccountsFailure(errorMessage));
      showError(errorMessage);
      throw error;
    }
  };

  /**
   * Fetch transactions for a specific account
   * @param {string} accountId - Account ID
   * @param {Object} params - Query parameters
   */
  const fetchTransactions = async (accountId, params = {}) => {
    dispatch(fetchTransactionsStart());
    try {
      const response = await accountService.getTransactions(accountId, params);
      dispatch(fetchTransactionsSuccess(response.data.transactions || response.data));
      return response.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      dispatch(fetchTransactionsFailure(errorMessage));
      showError(errorMessage);
      throw error;
    }
  };

  /**
   * Transfer funds between accounts
   * @param {Object} transferData - Transfer data
   */
  const transferFunds = async (transferData) => {
    setIsLoading(true);
    try {
      const response = await accountService.transferFunds(transferData);
      setIsLoading(false);
      return response.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      setIsLoading(false);
      showError(errorMessage);
      throw error;
    }
  };

  /**
   * Pay a bill
   * @param {Object} billData - Bill payment data
   */
  const payBill = async (billData) => {
    setIsLoading(true);
    try {
      const response = await accountService.payBill(billData);
      setIsLoading(false);
      return response.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      setIsLoading(false);
      showError(errorMessage);
      throw error;
    }
  };

  /**
   * Get user cards
   */
  const fetchCards = async () => {
    setIsLoading(true);
    try {
      const response = await accountService.getCards();
      setIsLoading(false);
      return response.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      setIsLoading(false);
      showError(errorMessage);
      throw error;
    }
  };

  /**
   * Block a card
   * @param {string} cardId - Card ID
   */
  const blockCard = async (cardId) => {
    setIsLoading(true);
    try {
      const response = await accountService.blockCard(cardId);
      setIsLoading(false);
      return response.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      setIsLoading(false);
      showError(errorMessage);
      throw error;
    }
  };

  /**
   * Unblock a card
   * @param {string} cardId - Card ID
   */
  const unblockCard = async (cardId) => {
    setIsLoading(true);
    try {
      const response = await accountService.unblockCard(cardId);
      setIsLoading(false);
      return response.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      setIsLoading(false);
      showError(errorMessage);
      throw error;
    }
  };

  /**
   * Request a new card
   * @param {Object} cardData - Card request data
   */
  const requestNewCard = async (cardData) => {
    setIsLoading(true);
    try {
      const response = await accountService.requestCard(cardData);
      setIsLoading(false);
      return response.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      setIsLoading(false);
      showError(errorMessage);
      throw error;
    }
  };

  return {
    accounts,
    transactions,
    loading: loading || isLoading,
    error,
    fetchAccounts,
    fetchTransactions,
    transferFunds,
    payBill,
    fetchCards,
    blockCard,
    unblockCard,
    requestNewCard
  };
};