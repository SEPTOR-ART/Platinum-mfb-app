/**
 * Format currency amount
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: 'NGN')
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'NGN') => {
  if (amount === null || amount === undefined) return '₦0.00';
  
  // Convert to number if it's a string
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  // Format as Nigerian Naira
  if (currency === 'NGN') {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(numAmount);
  }
  
  // Default formatting
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numAmount);
};

/**
 * Format account number by masking all but last 4 digits
 * @param {string} accountNumber - Account number to format
 * @returns {string} Formatted account number
 */
export const formatAccountNumber = (accountNumber) => {
  if (!accountNumber) return '';
  
  // Keep only last 4 digits visible
  const visibleDigits = 4;
  if (accountNumber.length <= visibleDigits) {
    return accountNumber;
  }
  
  const maskedPart = '*'.repeat(accountNumber.length - visibleDigits);
  const visiblePart = accountNumber.slice(-visibleDigits);
  
  return maskedPart + visiblePart;
};

/**
 * Format phone number in Nigerian format
 * @param {string} phone - Phone number to format
 * @returns {string} Formatted phone number
 */
export const formatPhoneNumber = (phone) => {
  if (!phone) return '';
  
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Format Nigerian phone numbers
  if (cleaned.startsWith('234')) {
    return `+${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 9)} ${cleaned.slice(9, 13)}`;
  } else if (cleaned.startsWith('0')) {
    return `+234 ${cleaned.slice(1, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7, 11)}`;
  }
  
  return phone;
};

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @param {string} format - Format type (default: 'short')
 * @returns {string} Formatted date string
 */
export const formatDate = (date, format = 'short') => {
  if (!date) return '';
  
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  if (format === 'short') {
    return dateObj.toLocaleDateString('en-NG', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } else if (format === 'long') {
    return dateObj.toLocaleDateString('en-NG', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } else if (format === 'time') {
    return dateObj.toLocaleTimeString('en-NG', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  
  return dateObj.toLocaleDateString('en-NG');
};

/**
 * Format transaction reference
 * @param {string} reference - Transaction reference
 * @returns {string} Formatted reference
 */
export const formatTransactionRef = (reference) => {
  if (!reference) return '';
  
  // Truncate long references
  if (reference.length > 20) {
    return reference.substring(0, 20) + '...';
  }
  
  return reference;
};

/**
 * Format BVN by masking all but last 4 digits
 * @param {string} bvn - BVN to format
 * @returns {string} Formatted BVN
 */
export const formatBVN = (bvn) => {
  if (!bvn) return '';
  
  // Keep only last 4 digits visible
  const visibleDigits = 4;
  if (bvn.length <= visibleDigits) {
    return bvn;
  }
  
  const maskedPart = '*'.repeat(bvn.length - visibleDigits);
  const visiblePart = bvn.slice(-visibleDigits);
  
  return maskedPart + visiblePart;
};