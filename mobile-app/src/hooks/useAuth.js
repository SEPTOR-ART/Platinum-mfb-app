import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import * as authService from '../services/authService';
import { loginStart, loginSuccess, loginFailure, logout } from '../store/authSlice';
import { handleApiError, showError } from '../utils/errorHandler';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, token, isAuthenticated, loading, error } = useSelector(state => state.auth);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Login user
   * @param {Object} credentials - User login credentials
   */
  const loginUser = async (credentials) => {
    dispatch(loginStart());
    try {
      const response = await authService.login(credentials);
      dispatch(loginSuccess(response.data));
      return response.data;
    } catch (error) {
      const errorMessage = handleApiError(error);
      dispatch(loginFailure(errorMessage));
      showError(errorMessage);
      throw error;
    }
  };

  /**
   * Register user
   * @param {Object} userData - User registration data
   */
  const registerUser = async (userData) => {
    setIsLoading(true);
    try {
      const response = await authService.register(userData);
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
   * Logout user
   */
  const logoutUser = () => {
    dispatch(logout());
  };

  return {
    user,
    token,
    isAuthenticated,
    loading: loading || isLoading,
    error,
    loginUser,
    registerUser,
    logoutUser,
  };
};