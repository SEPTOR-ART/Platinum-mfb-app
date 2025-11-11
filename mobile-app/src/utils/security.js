/**
 * Security utility functions for the banking app
 */

import CryptoJS from 'crypto-js';
import * as Keychain from 'react-native-keychain';

// Generate a random string of specified length
export const generateRandomString = (length = 32) => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
};

// Hash data using SHA256
export const hashData = async (data) => {
  try {
    return CryptoJS.SHA256(data).toString();
  } catch (error) {
    console.error('Error hashing data:', error);
    throw error;
  }
};

// Encrypt data
export const encryptData = (data, key) => {
  try {
    return CryptoJS.AES.encrypt(data, key).toString();
  } catch (error) {
    console.error('Error encrypting data:', error);
    throw error;
  }
};

// Decrypt data
export const decryptData = (ciphertext, key) => {
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, key);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    console.error('Error decrypting data:', error);
    throw error;
  }
};

// Generate encryption key
export const generateEncryptionKey = () => {
  return generateRandomString(32);
};

// Save encryption key to secure storage
export const saveEncryptionKey = async (key) => {
  try {
    await Keychain.setGenericPassword('encryptionKey', key, {
      service: 'platinum-mfb-encryption',
      accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
  } catch (error) {
    console.error('Error saving encryption key:', error);
    throw error;
  }
};

// Get encryption key from secure storage
export const getEncryptionKey = async () => {
  try {
    const credentials = await Keychain.getGenericPassword({
      service: 'platinum-mfb-encryption',
    });
    
    if (credentials) {
      return credentials.password;
    }
    
    return null;
  } catch (error) {
    console.error('Error getting encryption key:', error);
    return null;
  }
};

// Remove encryption key from secure storage
export const removeEncryptionKey = async () => {
  try {
    await Keychain.resetGenericPassword({
      service: 'platinum-mfb-encryption',
    });
  } catch (error) {
    console.error('Error removing encryption key:', error);
    throw error;
  }
};

// Sanitize input to prevent injection attacks
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
};

// Validate and sanitize user input
export const validateAndSanitizeInput = (input, maxLength = 255) => {
  if (!input) return '';
  
  // Trim whitespace
  let sanitized = input.trim();
  
  // Check length
  if (sanitized.length > maxLength) {
    sanitized = sanitized.substring(0, maxLength);
  }
  
  // Sanitize for security
  sanitized = sanitizeInput(sanitized);
  
  return sanitized;
};

// Generate secure token
export const generateSecureToken = () => {
  return CryptoJS.lib.WordArray.random(128/8).toString();
};

// Validate token format
export const validateToken = (token) => {
  return typeof token === 'string' && token.length > 0;
};

export default {
  generateRandomString,
  hashData,
  encryptData,
  decryptData,
  generateEncryptionKey,
  saveEncryptionKey,
  getEncryptionKey,
  removeEncryptionKey,
  sanitizeInput,
  validateAndSanitizeInput,
  generateSecureToken,
  validateToken,
};