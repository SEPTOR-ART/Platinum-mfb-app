/**
 * Fingerprint authentication utility functions
 */

import FingerprintScanner from 'react-native-fingerprint-scanner';

/**
 * Check if fingerprint authentication is available
 * @returns {Promise<boolean>} Whether fingerprint authentication is available
 */
export const isFingerprintAvailable = async () => {
  try {
    const biometryType = await FingerprintScanner.isSensorAvailable();
    return !!biometryType;
  } catch (error) {
    console.error('Error checking fingerprint availability:', error);
    return false;
  }
};

/**
 * Authenticate with fingerprint
 * @returns {Promise<boolean>} Whether authentication was successful
 */
export const authenticateWithFingerprint = async () => {
  try {
    await FingerprintScanner.authenticate({
      description: 'Scan your fingerprint to authenticate',
    });
    return true;
  } catch (error) {
    console.error('Fingerprint authentication error:', error);
    return false;
  }
};

/**
 * Get biometry type
 * @returns {Promise<string>} Biometry type (TouchID, FaceID, etc.)
 */
export const getBiometryType = async () => {
  try {
    const biometryType = await FingerprintScanner.isSensorAvailable();
    return biometryType || 'None';
  } catch (error) {
    console.error('Error getting biometry type:', error);
    return 'None';
  }
};

/**
 * Release fingerprint scanner
 */
export const releaseFingerprintScanner = () => {
  try {
    FingerprintScanner.release();
  } catch (error) {
    console.error('Error releasing fingerprint scanner:', error);
  }
};

export default {
  isFingerprintAvailable,
  authenticateWithFingerprint,
  getBiometryType,
  releaseFingerprintScanner,
};