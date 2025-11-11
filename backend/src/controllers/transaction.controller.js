const { v4: uuidv4 } = require('uuid');

// Import services
const transactionService = require('../services/transaction.service');
const accountService = require('../services/account.service');
const bankOneService = require('../services/bankone.service');
const nibssService = require('../services/nibss.service');

// Import utils
const { generateOTP } = require('../utils/security.utils');

/**
 * Get transaction history for the authenticated user
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.getTransactionHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const { page = 1, limit = 10 } = req.query;
    
    // Get transactions from service
    const transactions = await transactionService.getUserTransactions(userId, page, limit);
    
    res.status(200).json({
      success: true,
      data: transactions,
    });
  } catch (error) {
    console.error('Error fetching transaction history:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch transaction history',
      },
    });
  }
};

/**
 * Get a specific transaction by ID
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.getTransaction = async (req, res) => {
  try {
    const { transactionId } = req.params;
    const userId = req.user.id;
    
    // Get transaction from service
    const transaction = await transactionService.getTransactionById(transactionId, userId);
    
    if (!transaction) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Transaction not found',
        },
      });
    }
    
    res.status(200).json({
      success: true,
      data: transaction,
    });
  } catch (error) {
    console.error('Error fetching transaction:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch transaction',
      },
    });
  }
};

/**
 * Initiate a funds transfer
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.initiateTransfer = async (req, res) => {
  try {
    const { sourceAccountId, destinationAccount, destinationBankCode, amount, narration } = req.body;
    const userId = req.user.id;
    
    // Validate amount
    if (amount <= 0) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Transfer amount must be greater than zero',
        },
      });
    }
    
    // Get source account
    const sourceAccount = await accountService.getAccountById(sourceAccountId, userId);
    if (!sourceAccount) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Source account not found',
        },
      });
    }
    
    // Check if sufficient funds
    if (sourceAccount.availableBalance < amount) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Insufficient funds in source account',
        },
      });
    }
    
    // Validate destination account
    let destinationAccountName = '';
    if (destinationBankCode) {
      // Inter-bank transfer - validate with NIBSS
      const nibssResponse = await nibssService.validateAccount(destinationAccount, destinationBankCode);
      if (!nibssResponse.success) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Invalid destination account',
          },
        });
      }
      destinationAccountName = nibssResponse.accountName;
    } else {
      // Intra-bank transfer - validate with BankOne
      const bankOneResponse = await bankOneService.validateAccount(destinationAccount);
      if (!bankOneResponse.success) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Invalid destination account',
          },
        });
      }
      destinationAccountName = bankOneResponse.accountName;
    }
    
    // Generate transaction reference
    const transactionRef = `TXN-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    
    // Create transaction record
    const transactionData = {
      id: uuidv4(),
      transactionRef,
      userId,
      sourceAccountId,
      destinationAccount,
      destinationBankCode,
      destinationAccountName,
      transactionType: destinationBankCode ? 'inter-bank' : 'intra-bank',
      amount,
      fee: 0.00, // In a real app, this would be calculated based on transfer type
      totalAmount: amount,
      narration: narration || 'Transfer',
      status: 'pending',
    };
    
    const transaction = await transactionService.createTransaction(transactionData);
    
    // Process transfer with BankOne or NIBSS
    let transferResponse;
    if (destinationBankCode) {
      // Inter-bank transfer via NIBSS
      transferResponse = await nibssService.processTransfer({
        ...transactionData,
        reference: transactionRef,
      });
    } else {
      // Intra-bank transfer via BankOne
      transferResponse = await bankOneService.processTransfer({
        ...transactionData,
        reference: transactionRef,
      });
    }
    
    if (!transferResponse.success) {
      // Update transaction status to failed
      await transactionService.updateTransactionStatus(transaction.id, 'failed');
      
      return res.status(500).json({
        success: false,
        error: {
          message: 'Transfer failed',
        },
      });
    }
    
    // Update transaction status to completed
    await transactionService.updateTransactionStatus(transaction.id, 'completed');
    
    // Update account balances
    await accountService.updateAccountBalance(sourceAccountId, -amount);
    // In a real app, you would also update the destination account balance
    
    res.status(201).json({
      success: true,
      message: 'Transfer completed successfully',
      data: {
        transaction,
        reference: transactionRef,
      },
    });
  } catch (error) {
    console.error('Error initiating transfer:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to initiate transfer',
      },
    });
  }
};

/**
 * Validate a destination account number
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.validateAccount = async (req, res) => {
  try {
    const { accountNumber, bankCode } = req.query;
    
    if (!accountNumber) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Account number is required',
        },
      });
    }
    
    let validationResult;
    if (bankCode) {
      // Inter-bank validation with NIBSS
      validationResult = await nibssService.validateAccount(accountNumber, bankCode);
    } else {
      // Intra-bank validation with BankOne
      validationResult = await bankOneService.validateAccount(accountNumber);
    }
    
    if (!validationResult.success) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Account not found',
        },
      });
    }
    
    res.status(200).json({
      success: true,
      data: {
        accountNumber: validationResult.accountNumber,
        accountName: validationResult.accountName,
      },
    });
  } catch (error) {
    console.error('Error validating account:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to validate account',
      },
    });
  }
};