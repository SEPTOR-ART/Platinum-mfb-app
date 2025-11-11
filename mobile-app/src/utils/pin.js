/**
 * PIN management utility functions
 */

import * as Keychain from 'react-native-keychain';
import { hashData } from './security';

/**
 * Save PIN to secure storage
 * @param {string} pin - PIN to save
 * @returns {Promise<boolean>} Whether save was successful
 */
export const savePIN = async (pin) => {
  try {
    // Hash the PIN before storing
    const hashedPIN = await hashData(pin);
    
    // Save to secure storage
    await Keychain.setGenericPassword('userPIN', hashedPIN, {
      service: 'platinum-mfb-pin',
      accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
    
    return true;
  } catch (error) {
    console.error('Error saving PIN:', error);
    return false;
  }
};

/**
 * Verify PIN against stored PIN
 * @param {string} pin - PIN to verify
 * @returns {Promise<boolean>} Whether PIN is correct
 */
export const verifyPIN = async (pin) => {
  try {
    // Hash the provided PIN
    const hashedPIN = await hashData(pin);
    
    // Retrieve stored PIN
    const credentials = await Keychain.getGenericPassword({
      service: 'platinum-mfb-pin',
    });
    
    if (!credentials) {
      return false;
    }
    
    // Compare hashed PINs
    return credentials.password === hashedPIN;
  } catch (error) {
    console.error('Error verifying PIN:', error);
    return false;
  }
};

/**
 * Check if PIN is set
 * @returns {Promise<boolean>} Whether PIN is set
 */
export const isPINSet = async () => {
  try {
    const credentials = await Keychain.getGenericPassword({
      service: 'platinum-mfb-pin',
    });
    
    return !!credentials;
  } catch (error) {
    console.error('Error checking if PIN is set:', error);
    return false;
  }
};

/**
 * Remove PIN from storage
 * @returns {Promise<boolean>} Whether removal was successful
 */
export const removePIN = async () => {
  try {
    await Keychain.resetGenericPassword({
      service: 'platinum-mfb-pin',
    });
    
    return true;
  } catch (error) {
    console.error('Error removing PIN:', error);
    return false;
  }
};

/**
 * Validate PIN format
 * @param {string} pin - PIN to validate
 * @returns {Object} Validation result
 */
export const validatePIN = (pin) => {
  const isValid = pin && pin.length === 4 && /^\d{4}$/.test(pin);
  
  return {
    isValid,
    errors: isValid ? [] : [
      !pin ? 'PIN is required' : '',
      pin && pin.length !== 4 ? 'PIN must be 4 digits' : '',
      pin && !/^\d{4}$/.test(pin) ? 'PIN must contain only digits' : ''
    ].filter(Boolean)
  };
};

export default {
  savePIN,
  verifyPIN,
  isPINSet,
  removePIN,
  validatePIN,
};