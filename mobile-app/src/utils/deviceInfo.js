import { Platform, Dimensions, PixelRatio } from 'react-native';
import DeviceInfo from 'react-native-device-info';

/**
 * Get device information
 * @returns {Object} Device information
 */
export const getDeviceInfo = () => {
  return {
    brand: DeviceInfo.getBrand(),
    model: DeviceInfo.getModel(),
    systemName: DeviceInfo.getSystemName(),
    systemVersion: DeviceInfo.getSystemVersion(),
    deviceId: DeviceInfo.getDeviceId(),
    uniqueId: DeviceInfo.getUniqueId(),
    userAgent: DeviceInfo.getUserAgentSync(),
    isTablet: DeviceInfo.isTablet(),
    isEmulator: DeviceInfo.isEmulatorSync(),
  };
};

/**
 * Get screen dimensions
 * @returns {Object} Screen dimensions
 */
export const getScreenDimensions = () => {
  const { width, height } = Dimensions.get('window');
  return {
    width,
    height,
    scale: PixelRatio.get(),
    fontScale: PixelRatio.getFontScale(),
  };
};

/**
 * Get platform information
 * @returns {Object} Platform information
 */
export const getPlatformInfo = () => {
  return {
    os: Platform.OS,
    version: Platform.Version,
    isAndroid: Platform.OS === 'android',
    isIOS: Platform.OS === 'ios',
  };
};

/**
 * Get app information
 * @returns {Object} App information
 */
export const getAppInfo = () => {
  return {
    version: DeviceInfo.getVersion(),
    buildNumber: DeviceInfo.getBuildNumber(),
    bundleId: DeviceInfo.getBundleId(),
    appName: DeviceInfo.getApplicationName(),
  };
};

/**
 * Get device locale
 * @returns {string} Device locale
 */
export const getDeviceLocale = () => {
  return DeviceInfo.getDeviceLocale();
};