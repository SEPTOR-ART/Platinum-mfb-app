import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Save data to async storage
 * @param {string} key - Storage key
 * @param {any} value - Data to store
 * @returns {Promise<boolean>} Success status
 */
export const saveData = async (key, value) => {
  try {
    const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
    await AsyncStorage.setItem(key, stringValue);
    return true;
  } catch (error) {
    console.error('Error saving data to async storage:', error);
    return false;
  }
};

/**
 * Get data from async storage
 * @param {string} key - Storage key
 * @returns {Promise<any>} Stored data or null
 */
export const getData = async (key) => {
  try {
    const value = await AsyncStorage.getItem(key);
    if (value !== null) {
      try {
        return JSON.parse(value);
      } catch (e) {
        return value;
      }
    }
    return null;
  } catch (error) {
    console.error('Error getting data from async storage:', error);
    return null;
  }
};

/**
 * Remove data from async storage
 * @param {string} key - Storage key
 * @returns {Promise<boolean>} Success status
 */
export const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error removing data from async storage:', error);
    return false;
  }
};

/**
 * Clear all data from async storage
 * @returns {Promise<boolean>} Success status
 */
export const clearAllData = async () => {
  try {
    await AsyncStorage.clear();
    return true;
  } catch (error) {
    console.error('Error clearing async storage:', error);
    return false;
  }
};

/**
 * Get all keys from async storage
 * @returns {Promise<Array>} Array of keys
 */
export const getAllKeys = async () => {
  try {
    return await AsyncStorage.getAllKeys();
  } catch (error) {
    console.error('Error getting all keys from async storage:', error);
    return [];
  }
};

/**
 * Check if a key exists in async storage
 * @param {string} key - Storage key
 * @returns {Promise<boolean>} Whether key exists
 */
export const hasKey = async (key) => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    return keys.includes(key);
  } catch (error) {
    console.error('Error checking if key exists in async storage:', error);
    return false;
  }
};