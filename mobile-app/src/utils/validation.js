/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} Whether email is valid
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {Object} Validation result
 */
export const validatePassword = (password) => {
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
 * Validate Nigerian phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} Whether phone number is valid
 */
export const validateNigerianPhone = (phone) => {
  // Nigerian phone numbers start with +234 or 0, followed by 10 digits
  const phoneRegex = /^(\+234|0)[789]\d{9}$/;
  return phoneRegex.test(phone);
};

/**
 * Validate BVN format
 * @param {string} bvn - BVN to validate
 * @returns {boolean} Whether BVN is valid
 */
export const validateBVN = (bvn) => {
  // BVN should be exactly 11 digits
  const bvnRegex = /^\d{11}$/;
  return bvnRegex.test(bvn);
};

/**
 * Validate account number format
 * @param {string} accountNumber - Account number to validate
 * @returns {boolean} Whether account number is valid
 */
export const validateAccountNumber = (accountNumber) => {
  // Account number should be 10 digits
  const accountRegex = /^\d{10}$/;
  return accountRegex.test(accountNumber);
};

/**
 * Validate amount format
 * @param {string|number} amount - Amount to validate
 * @returns {boolean} Whether amount is valid
 */
export const validateAmount = (amount) => {
  // Amount should be a positive number with up to 2 decimal places
  const amountRegex = /^\d+(\.\d{1,2})?$/;
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  return amountRegex.test(amount) && numAmount > 0;
};

/**
 * Validate required field
 * @param {string} value - Field value to validate
 * @returns {boolean} Whether field is valid
 */
export const validateRequired = (value) => {
  return value !== null && value !== undefined && value.toString().trim() !== '';
};

/**
 * Validate name format
 * @param {string} name - Name to validate
 * @returns {boolean} Whether name is valid
 */
export const validateName = (name) => {
  // Name should contain only letters, spaces, hyphens, and apostrophes
  const nameRegex = /^[A-Za-z\s\-']+$/;
  return nameRegex.test(name) && name.trim().length > 0;
};