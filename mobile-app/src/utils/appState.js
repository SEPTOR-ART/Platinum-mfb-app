import { AppState } from 'react-native';

/**
 * Get current app state
 * @returns {string} Current app state ('active', 'background', 'inactive')
 */
export const getCurrentAppState = () => {
  return AppState.currentState;
};

/**
 * Subscribe to app state changes
 * @param {Function} callback - Callback function to handle app state changes
 * @returns {Function} Unsubscribe function
 */
export const subscribeToAppStateChanges = (callback) => {
  const subscription = AppState.addEventListener('change', callback);
  return () => {
    subscription?.remove();
  };
};

/**
 * Check if app is in foreground
 * @returns {boolean} Whether app is in foreground
 */
export const isAppInForeground = () => {
  return AppState.currentState === 'active';
};

/**
 * Check if app is in background
 * @returns {boolean} Whether app is in background
 */
export const isAppInBackground = () => {
  return AppState.currentState === 'background';
};

/**
 * Subscribe to app coming to foreground
 * @param {Function} callback - Callback function to handle foreground event
 * @returns {Function} Unsubscribe function
 */
export const subscribeToForeground = (callback) => {
  let wasInBackground = false;
  
  const handleAppStateChange = (nextAppState) => {
    if (wasInBackground && nextAppState === 'active') {
      callback();
    }
    
    wasInBackground = nextAppState === 'background';
  };
  
  return subscribeToAppStateChanges(handleAppStateChange);
};