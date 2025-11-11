export const APP_CONSTANTS = {
  // API Endpoints
  API_ENDPOINTS: {
    AUTH: '/auth',
    ACCOUNTS: '/accounts',
    TRANSACTIONS: '/transactions',
    BILLS: '/bills',
    CARDS: '/cards',
  },
  
  // Storage Keys
  STORAGE_KEYS: {
    ACCESS_TOKEN: 'accessToken',
    REFRESH_TOKEN: 'refreshToken',
    USER_DATA: 'userData',
  },
  
  // Biometric Types
  BIOMETRIC_TYPES: {
    TOUCH_ID: 'TouchID',
    FACE_ID: 'FaceID',
    FINGERPRINT: 'Fingerprint',
  },
  
  // Account Types
  ACCOUNT_TYPES: {
    SAVINGS: 'savings',
    CURRENT: 'current',
  },
  
  // Transaction Types
  TRANSACTION_TYPES: {
    DEBIT: 'debit',
    CREDIT: 'credit',
  },
  
  // Card Types
  CARD_TYPES: {
    VERVE: 'verve',
    MASTERCARD: 'mastercard',
    VISA: 'visa',
  },
  
  // Bill Categories
  BILL_CATEGORIES: {
    AIRTIME: 'airtime',
    ELECTRICITY: 'electricity',
    CABLE: 'cable',
    WATER: 'water',
    EDUCATION: 'education',
    INSURANCE: 'insurance',
    GOVERNMENT: 'government',
  },
  
  // Error Messages
  ERROR_MESSAGES: {
    NETWORK_ERROR: 'Network error. Please check your connection and try again.',
    UNAUTHORIZED: 'Unauthorized. Please login again.',
    SERVER_ERROR: 'Server error. Please try again later.',
  },
  
  // Success Messages
  SUCCESS_MESSAGES: {
    LOGIN_SUCCESS: 'Login successful',
    REGISTRATION_SUCCESS: 'Registration successful',
    TRANSFER_SUCCESS: 'Transfer completed successfully',
    PAYMENT_SUCCESS: 'Payment processed successfully',
  },
};