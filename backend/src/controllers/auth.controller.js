const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');

// Import services
const authService = require('../services/auth.service');
const emailService = require('../services/email.service');
const smsService = require('../services/sms.service');
const nibssService = require('../services/nibss.service');

// Import utils
const { generateOTP } = require('../utils/security.utils');

// Import models
const User = require('../models/user.model');

// Environment variables
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'your-refresh-secret-key';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '15m';
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || '7d';

/**
 * Register a new user
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.register = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findByEmailOrPhone(email, phone);
    if (existingUser) {
      return res.status(400).json({ 
        message: 'User with this email or phone number already exists' 
      });
    }

    // Hash password
    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user
    const userId = uuidv4();
    const user = await User.create({
      id: userId,
      firstName,
      lastName,
      email,
      phone,
      passwordHash: hashedPassword,
    });

    // Generate OTPs for email and phone verification
    const emailOTP = generateOTP();
    const phoneOTP = generateOTP();

    // Save OTPs (in a real app, you would save these to a database or cache)
    // For now, we'll simulate saving them

    // Send verification emails and SMS
    await emailService.sendVerificationEmail(email, emailOTP);
    await smsService.sendVerificationSMS(phone, phoneOTP);

    // Generate tokens
    const accessToken = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    const refreshToken = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_REFRESH_SECRET,
      { expiresIn: JWT_REFRESH_EXPIRES_IN }
    );

    // Save refresh token to database (in a real app)
    await authService.saveRefreshToken(user.id, refreshToken);

    res.status(201).json({
      message: 'User registered successfully. Please check your email and phone for verification codes.',
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
      },
      tokens: {
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

/**
 * Login user
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check if email is verified
    if (!user.isEmailVerified) {
      return res.status(401).json({ message: 'Please verify your email before logging in' });
    }

    // Check if phone is verified
    if (!user.isPhoneVerified) {
      return res.status(401).json({ message: 'Please verify your phone number before logging in' });
    }

    // Check if BVN is verified
    if (!user.isBvnVerified) {
      return res.status(401).json({ message: 'Please verify your BVN before logging in' });
    }

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      // Increment failed login attempts
      await User.incrementFailedLoginAttempts(user.id);
      
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Reset failed login attempts
    await User.resetFailedLoginAttempts(user.id);

    // Update last login timestamp
    await User.updateLastLogin(user.id);

    // Generate tokens
    const accessToken = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    const refreshToken = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_REFRESH_SECRET,
      { expiresIn: JWT_REFRESH_EXPIRES_IN }
    );

    // Save refresh token to database (in a real app)
    await authService.saveRefreshToken(user.id, refreshToken);

    res.status(200).json({
      message: 'Login successful',
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
      },
      tokens: {
        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

/**
 * Verify phone number with OTP
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.verifyPhone = async (req, res) => {
  try {
    const { phone, otp } = req.body;

    // In a real app, you would check the OTP against what was saved
    // For now, we'll simulate verification

    // Update user's phone verification status
    const user = await User.findByPhone(phone);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    await User.updatePhoneVerification(user.id, true);

    res.status(200).json({
      message: 'Phone number verified successfully',
    });
  } catch (error) {
    console.error('Phone verification error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

/**
 * Verify email with OTP
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.verifyEmail = async (req, res) => {
  try {
    const { email, otp } = req.body;

    // In a real app, you would check the OTP against what was saved
    // For now, we'll simulate verification

    // Update user's email verification status
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    await User.updateEmailVerification(user.id, true);

    res.status(200).json({
      message: 'Email verified successfully',
    });
  } catch (error) {
    console.error('Email verification error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

/**
 * Validate BVN through NIBSS
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.validateBVN = async (req, res) => {
  try {
    const { bvn } = req.body;

    // Call NIBSS service to validate BVN
    const bvnData = await nibssService.validateBVN(bvn);

    if (!bvnData) {
      return res.status(404).json({ message: 'BVN not found or invalid' });
    }

    // Update user's BVN verification status
    // In a real app, you would associate this with a specific user
    // For now, we'll just return success

    res.status(200).json({
      message: 'BVN validated successfully',
      data: bvnData,
    });
  } catch (error) {
    console.error('BVN validation error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

/**
 * Refresh access token
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    // Verify refresh token
    const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET);

    // Check if refresh token exists in database
    const isValidToken = await authService.validateRefreshToken(decoded.userId, refreshToken);
    if (!isValidToken) {
      return res.status(401).json({ message: 'Invalid refresh token' });
    }

    // Generate new tokens
    const newAccessToken = jwt.sign(
      { userId: decoded.userId, email: decoded.email },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    const newRefreshToken = jwt.sign(
      { userId: decoded.userId, email: decoded.email },
      JWT_REFRESH_SECRET,
      { expiresIn: JWT_REFRESH_EXPIRES_IN }
    );

    // Replace refresh token in database
    await authService.replaceRefreshToken(decoded.userId, refreshToken, newRefreshToken);

    res.status(200).json({
      message: 'Token refreshed successfully',
      tokens: {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      },
    });
  } catch (error) {
    console.error('Token refresh error:', error);
    res.status(401).json({ message: 'Invalid refresh token' });
  }
};

/**
 * Request password reset
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    // Find user by email
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Generate password reset token
    const resetToken = uuidv4();
    const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour from now

    // Save reset token to database
    await User.savePasswordResetToken(user.id, resetToken, resetTokenExpiry);

    // Send password reset email
    await emailService.sendPasswordResetEmail(email, resetToken);

    res.status(200).json({
      message: 'Password reset email sent. Please check your inbox.',
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

/**
 * Reset password with token
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;

    // Find user by reset token
    const user = await User.findByPasswordResetToken(token);
    if (!user) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    // Check if token has expired
    if (user.resetTokenExpiry < new Date()) {
      return res.status(401).json({ message: 'Token has expired' });
    }

    // Hash new password
    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Update user's password
    await User.updatePassword(user.id, hashedPassword);

    // Clear reset token
    await User.clearPasswordResetToken(user.id);

    res.status(200).json({
      message: 'Password reset successfully',
    });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};