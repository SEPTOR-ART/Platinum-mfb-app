import { Alert, ToastAndroid, Platform } from 'react-native';

/**
 * Show an alert dialog
 * @param {string} title - Alert title
 * @param {string} message - Alert message
 * @param {Array} buttons - Alert buttons
 * @param {Object} options - Alert options
 */
export const showAlert = (title, message, buttons = [], options = {}) => {
  Alert.alert(title, message, buttons, options);
};

/**
 * Show a toast message
 * @param {string} message - Toast message
 * @param {string} duration - Toast duration ('short' or 'long')
 */
export const showToast = (message, duration = 'short') => {
  if (Platform.OS === 'android') {
    ToastAndroid.show(message, duration === 'short' ? ToastAndroid.SHORT : ToastAndroid.LONG);
  } else {
    // iOS doesn't have a native toast, so we'll use an alert
    Alert.alert('', message, [{ text: 'OK' }]);
  }
};

/**
 * Show a success alert
 * @param {string} message - Success message
 * @param {Function} onPress - Callback function
 */
export const showSuccessAlert = (message, onPress = () => {}) => {
  Alert.alert('Success', message, [{ text: 'OK', onPress }]);
};

/**
 * Show an error alert
 * @param {string} message - Error message
 * @param {Function} onPress - Callback function
 */
export const showErrorAlert = (message, onPress = () => {}) => {
  Alert.alert('Error', message, [{ text: 'OK', onPress }]);
};

/**
 * Show a confirmation dialog
 * @param {string} title - Confirmation title
 * @param {string} message - Confirmation message
 * @param {Function} onConfirm - Confirm callback
 * @param {Function} onCancel - Cancel callback
 */
export const showConfirmDialog = (title, message, onConfirm = () => {}, onCancel = () => {}) => {
  Alert.alert(
    title,
    message,
    [
      { text: 'Cancel', style: 'cancel', onPress: onCancel },
      { text: 'OK', onPress: onConfirm },
    ],
    { cancelable: false }
  );
};

/**
 * Show an action sheet
 * @param {string} title - Action sheet title
 * @param {string} message - Action sheet message
 * @param {Array} actions - Action sheet actions
 * @param {string} cancelButtonText - Cancel button text
 */
export const showActionSheet = (title, message, actions, cancelButtonText = 'Cancel') => {
  const buttons = [
    ...actions.map(action => ({
      text: action.text,
      onPress: action.onPress,
      style: action.style || 'default',
    })),
    { text: cancelButtonText, style: 'cancel' },
  ];

  Alert.alert(title, message, buttons, { cancelable: true });
};