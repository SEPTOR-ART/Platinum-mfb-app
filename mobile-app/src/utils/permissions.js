import { PermissionsAndroid, Platform } from 'react-native';

/**
 * Request camera permission
 * @returns {Promise<boolean>} Permission granted status
 */
export const requestCameraPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'This app needs access to your camera to scan documents.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (error) {
      console.error('Error requesting camera permission:', error);
      return false;
    }
  }
  return true; // iOS permissions are handled differently
};

/**
 * Request storage permission
 * @returns {Promise<boolean>} Permission granted status
 */
export const requestStoragePermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'Storage Permission',
          message: 'This app needs access to your storage to save documents.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (error) {
      console.error('Error requesting storage permission:', error);
      return false;
    }
  }
  return true; // iOS permissions are handled differently
};

/**
 * Request location permission
 * @returns {Promise<boolean>} Permission granted status
 */
export const requestLocationPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'This app needs access to your location for fraud detection.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (error) {
      console.error('Error requesting location permission:', error);
      return false;
    }
  }
  return true; // iOS permissions are handled differently
};

/**
 * Check if camera permission is granted
 * @returns {Promise<boolean>} Permission granted status
 */
export const checkCameraPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.CAMERA);
      return granted;
    } catch (error) {
      console.error('Error checking camera permission:', error);
      return false;
    }
  }
  return true; // iOS permissions are handled differently
};

/**
 * Check if storage permission is granted
 * @returns {Promise<boolean>} Permission granted status
 */
export const checkStoragePermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE);
      return granted;
    } catch (error) {
      console.error('Error checking storage permission:', error);
      return false;
    }
  }
  return true; // iOS permissions are handled differently
};

/**
 * Check if location permission is granted
 * @returns {Promise<boolean>} Permission granted status
 */
export const checkLocationPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
      return granted;
    } catch (error) {
      console.error('Error checking location permission:', error);
      return false;
    }
  }
  return true; // iOS permissions are handled differently
};