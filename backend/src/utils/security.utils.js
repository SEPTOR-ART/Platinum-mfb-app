const crypto = require('crypto');

/**
 * Generate a random OTP (One-Time Password)
 * @param {number} length - Length of the OTP (default: 6)
 * @returns {string} Generated OTP
 */
exports.generateOTP = (length = 6) => {
  const digits = '0123456789';
  let otp = '';
  
  for (let i = 0; i < length; i++) {
    otp += digits[Math.floor(Math.random() * 10)];
  }
  
  return otp;
};

/**
 * Generate a random token
 * @param {number} length - Length of the token in bytes (default: 32)
 * @returns {string} Generated token as hexadecimal string
 */
exports.generateToken = (length = 32) => {
  return crypto.randomBytes(length).toString('hex');
};

/**
 * Hash a token using SHA-256
 * @param {string} token - Token to hash
 * @returns {string} Hashed token
 */
exports.hashToken = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex');
};

/**
 * Generate a random string
 * @param {number} length - Length of the string (default: 32)
 * @returns {string} Generated random string
 */
exports.generateRandomString = (length = 32) => {
  return crypto.randomBytes(length).toString('hex');
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} Validation result
 */
exports.validatePasswordStrength = (password) => {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumbers = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  
  const isValid = password.length >= minLength && 
                 hasUpperCase && 
                 hasLowerCase && 
                 hasNumbers && 
                 hasSpecialChar;
  
  return {
    isValid,
    minLength,
    hasUpperCase,
    hasLowerCase,
    hasNumbers,
    hasSpecialChar,
  };
};

/**
 * Mask sensitive data (e.g., phone numbers, account numbers)
 * @param {string} data - Data to mask
 * @param {number} visibleChars - Number of characters to keep visible at the end (default: 4)
 * @returns {string} Masked data
 */
exports.maskSensitiveData = (data, visibleChars = 4) => {
  if (!data || data.length <= visibleChars) {
    return data;
  }
  
  const maskedPart = '*'.repeat(data.length - visibleChars);
  const visiblePart = data.slice(-visibleChars);
  
  return maskedPart + visiblePart;
};

/**
 * Validate BVN format
 * @param {string} bvn - BVN to validate
 * @returns {boolean} Whether BVN is valid
 */
exports.validateBVN = (bvn) => {
  // BVN should be exactly 11 digits
  const bvnRegex = /^\d{11}$/;
  return bvnRegex.test(bvn);
};

/**
 * Validate Nigerian phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} Whether phone number is valid
 */
exports.validateNigerianPhone = (phone) => {
  // Nigerian phone numbers start with +234 or 0, followed by 10 digits
  const phoneRegex = /^(\+234|0)[789]\d{9}$/;
  return phoneRegex.test(phone);
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} Whether email is valid
 */
exports.validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};