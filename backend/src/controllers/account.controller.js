const { v4: uuidv4 } = require('uuid');

// Import services
const accountService = require('../services/account.service');
const bankOneService = require('../services/bankone.service');

/**
 * Get all accounts for the authenticated user
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.getAccounts = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Get accounts from service
    const accounts = await accountService.getUserAccounts(userId);
    
    res.status(200).json({
      success: true,
      data: accounts,
    });
  } catch (error) {
    console.error('Error fetching accounts:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch accounts',
      },
    });
  }
};

/**
 * Get a specific account by ID
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.getAccount = async (req, res) => {
  try {
    const { accountId } = req.params;
    const userId = req.user.id;
    
    // Get account from service
    const account = await accountService.getAccountById(accountId, userId);
    
    if (!account) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Account not found',
        },
      });
    }
    
    res.status(200).json({
      success: true,
      data: account,
    });
  } catch (error) {
    console.error('Error fetching account:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch account',
      },
    });
  }
};

/**
 * Create a new account
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.createAccount = async (req, res) => {
  try {
    const { accountType, initialDeposit } = req.body;
    const userId = req.user.id;
    
    // Validate account type
    if (!['savings', 'current'].includes(accountType)) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Invalid account type. Must be either savings or current',
        },
      });
    }
    
    // Create account in BankOne CBA
    const bankOneResponse = await bankOneService.createAccount({
      userId,
      accountType,
      initialDeposit,
    });
    
    if (!bankOneResponse.success) {
      return res.status(500).json({
        success: false,
        error: {
          message: 'Failed to create account in core banking system',
        },
      });
    }
    
    // Save account to local database
    const accountData = {
      id: uuidv4(),
      userId,
      accountNumber: bankOneResponse.accountNumber,
      accountName: `${req.user.firstName} ${req.user.lastName}`,
      accountType,
      accountTier: 1, // Default tier
      currency: 'NGN',
      availableBalance: initialDeposit || 0.00,
      ledgerBalance: initialDeposit || 0.00,
      accountStatus: 'active',
      cbaAccountId: bankOneResponse.accountId,
    };
    
    const account = await accountService.createAccount(accountData);
    
    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      data: account,
    });
  } catch (error) {
    console.error('Error creating account:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to create account',
      },
    });
  }
};