import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Keychain from 'react-native-keychain';

/**
 * Save data to AsyncStorage
 * @param {string} key - Storage key
 * @param {any} value - Data to store
 * @returns {Promise} AsyncStorage promise
 */
export const saveToStorage = async (key, value) => {
  try {
    const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
    return await AsyncStorage.setItem(key, stringValue);
  } catch (error) {
    console.error('Error saving to storage:', error);
    throw error;
  }
};

/**
 * Get data from AsyncStorage
 * @param {string} key - Storage key
 * @returns {Promise} AsyncStorage promise
 */
export const getFromStorage = async (key) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value === null) {
      return null;
    }
    
    // Try to parse as JSON, if it fails return as string
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  } catch (error) {
    console.error('Error getting from storage:', error);
    return null;
  }
};

/**
 * Remove data from AsyncStorage
 * @param {string} key - Storage key
 * @returns {Promise} AsyncStorage promise
 */
export const removeFromStorage = async (key) => {
  try {
    return await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error('Error removing from storage:', error);
    throw error;
  }
};

/**
 * Save credentials to Keychain
 * @param {string} username - Username
 * @param {string} password - Password
 * @returns {Promise} Keychain promise
 */
export const saveCredentials = async (username, password) => {
  try {
    return await Keychain.setGenericPassword(username, password);
  } catch (error) {
    console.error('Error saving credentials:', error);
    throw error;
  }
};

/**
 * Get credentials from Keychain
 * @returns {Promise} Keychain promise
 */
export const getCredentials = async () => {
  try {
    return await Keychain.getGenericPassword();
  } catch (error) {
    console.error('Error getting credentials:', error);
    return false;
  }
};

/**
 * Reset credentials from Keychain
 * @returns {Promise} Keychain promise
 */
export const resetCredentials = async () => {
  try {
    return await Keychain.resetGenericPassword();
  } catch (error) {
    console.error('Error resetting credentials:', error);
    return false;
  }
};

/**
 * Save authentication tokens
 * @param {string} accessToken - Access token
 * @param {string} refreshToken - Refresh token
 * @returns {Promise} Promise that resolves when tokens are saved
 */
export const saveTokens = async (accessToken, refreshToken) => {
  try {
    await Promise.all([
      saveToStorage('accessToken', accessToken),
      saveToStorage('refreshToken', refreshToken)
    ]);
  } catch (error) {
    console.error('Error saving tokens:', error);
    throw error;
  }
};

/**
 * Get authentication tokens
 * @returns {Promise} Promise that resolves with tokens object
 */
export const getTokens = async () => {
  try {
    const [accessToken, refreshToken] = await Promise.all([
      getFromStorage('accessToken'),
      getFromStorage('refreshToken')
    ]);
    
    return { accessToken, refreshToken };
  } catch (error) {
    console.error('Error getting tokens:', error);
    return { accessToken: null, refreshToken: null };
  }
};

/**
 * Clear authentication tokens
 * @returns {Promise} Promise that resolves when tokens are cleared
 */
export const clearTokens = async () => {
  try {
    await Promise.all([
      removeFromStorage('accessToken'),
      removeFromStorage('refreshToken')
    ]);
  } catch (error) {
    console.error('Error clearing tokens:', error);
    throw error;
  }
};