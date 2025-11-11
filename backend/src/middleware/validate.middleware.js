const { validationResult, check, oneOf } = require('express-validator');
const { validateBVN, validateNigerianPhone, validateEmail } = require('../utils/security.utils');

/**
 * Handle validation results
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next function
 */
exports.handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Validation failed',
        details: errors.array(),
      },
    });
  }
  next();
};

/**
 * Validate registration data
 */
exports.validateRegistration = [
  check('firstName')
    .notEmpty()
    .withMessage('First name is required')
    .isLength({ min: 2 })
    .withMessage('First name must be at least 2 characters long')
    .trim(),
  
  check('lastName')
    .notEmpty()
    .withMessage('Last name is required')
    .isLength({ min: 2 })
    .withMessage('Last name must be at least 2 characters long')
    .trim(),
  
  check('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address')
    .custom(validateEmail)
    .withMessage('Please provide a valid email address'),
  
  check('phone')
    .notEmpty()
    .withMessage('Phone number is required')
    .custom(validateNigerianPhone)
    .withMessage('Please provide a valid Nigerian phone number'),
  
  check('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number and one special character'),
];

/**
 * Validate login data
 */
exports.validateLogin = [
  check('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address'),
  
  check('password')
    .notEmpty()
    .withMessage('Password is required'),
];

/**
 * Validate BVN data
 */
exports.validateBVN = [
  check('bvn')
    .notEmpty()
    .withMessage('BVN is required')
    .custom(validateBVN)
    .withMessage('Please provide a valid 11-digit BVN'),
];

/**
 * Validate phone verification data
 */
exports.validatePhoneVerification = [
  check('phone')
    .notEmpty()
    .withMessage('Phone number is required')
    .custom(validateNigerianPhone)
    .withMessage('Please provide a valid Nigerian phone number'),
  
  check('otp')
    .notEmpty()
    .withMessage('OTP is required')
    .isLength({ min: 6, max: 6 })
    .withMessage('OTP must be exactly 6 digits'),
];

/**
 * Validate email verification data
 */
exports.validateEmailVerification = [
  check('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address'),
  
  check('otp')
    .notEmpty()
    .withMessage('OTP is required')
    .isLength({ min: 6, max: 6 })
    .withMessage('OTP must be exactly 6 digits'),
];

/**
 * Validate password reset request
 */
exports.validatePasswordResetRequest = [
  check('email')
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please provide a valid email address'),
];

/**
 * Validate password reset
 */
exports.validatePasswordReset = [
  check('token')
    .notEmpty()
    .withMessage('Reset token is required'),
  
  check('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, one number and one special character'),
];

/**
 * Validate refresh token
 */
exports.validateRefreshToken = [
  check('refreshToken')
    .notEmpty()
    .withMessage('Refresh token is required'),
];