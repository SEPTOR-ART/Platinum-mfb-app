import NetInfo from '@react-native-community/netinfo';

/**
 * Check network connectivity
 * @returns {Promise} Promise that resolves with network state
 */
export const checkNetworkConnectivity = async () => {
  try {
    const state = await NetInfo.fetch();
    return {
      isConnected: state.isConnected,
      isInternetReachable: state.isInternetReachable,
      type: state.type,
    };
  } catch (error) {
    console.error('Error checking network connectivity:', error);
    return {
      isConnected: false,
      isInternetReachable: false,
      type: 'unknown',
    };
  }
};

/**
 * Subscribe to network state changes
 * @param {Function} callback - Callback function to handle network state changes
 * @returns {Function} Unsubscribe function
 */
export const subscribeToNetworkChanges = (callback) => {
  return NetInfo.addEventListener(state => {
    callback({
      isConnected: state.isConnected,
      isInternetReachable: state.isInternetReachable,
      type: state.type,
    });
  });
};

/**
 * Check if device is connected to WiFi
 * @returns {Promise} Promise that resolves with boolean
 */
export const isWiFiConnected = async () => {
  try {
    const state = await NetInfo.fetch();
    return state.type === 'wifi' && state.isConnected;
  } catch (error) {
    console.error('Error checking WiFi connectivity:', error);
    return false;
  }
};

/**
 * Check if device is connected to cellular network
 * @returns {Promise} Promise that resolves with boolean
 */
export const isCellularConnected = async () => {
  try {
    const state = await NetInfo.fetch();
    return state.type === 'cellular' && state.isConnected;
  } catch (error) {
    console.error('Error checking cellular connectivity:', error);
    return false;
  }
};