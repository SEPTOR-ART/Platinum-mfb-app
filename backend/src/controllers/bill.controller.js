const { v4: uuidv4 } = require('uuid');

// Import services
const billService = require('../services/bill.service');
const accountService = require('../services/account.service');
const interswitchService = require('../services/interswitch.service');

/**
 * Get bill payment categories
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.getCategories = async (req, res) => {
  try {
    // Get categories from service
    const categories = await billService.getCategories();
    
    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error('Error fetching bill categories:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch bill categories',
      },
    });
  }
};

/**
 * Get billers by category
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.getBillersByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    
    // Get billers from service
    const billers = await billService.getBillersByCategory(category);
    
    res.status(200).json({
      success: true,
      data: billers,
    });
  } catch (error) {
    console.error('Error fetching billers:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch billers',
      },
    });
  }
};

/**
 * Validate customer details for bill payment
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.validateCustomer = async (req, res) => {
  try {
    const { billerId, customerId } = req.body;
    
    if (!billerId || !customerId) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Biller ID and customer ID are required',
        },
      });
    }
    
    // Validate customer with Interswitch
    const validationResponse = await interswitchService.validateCustomer(billerId, customerId);
    
    if (!validationResponse.success) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Customer validation failed',
        },
      });
    }
    
    res.status(200).json({
      success: true,
      data: validationResponse,
    });
  } catch (error) {
    console.error('Error validating customer:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to validate customer',
      },
    });
  }
};

/**
 * Process a bill payment
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.processPayment = async (req, res) => {
  try {
    const { billerId, customerId, amount, accountId, narration } = req.body;
    const userId = req.user.id;
    
    // Validate amount
    if (amount <= 0) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Payment amount must be greater than zero',
        },
      });
    }
    
    // Get source account
    const sourceAccount = await accountService.getAccountById(accountId, userId);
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
    
    // Validate customer with Interswitch
    const validationResponse = await interswitchService.validateCustomer(billerId, customerId);
    if (!validationResponse.success) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Customer validation failed',
        },
      });
    }
    
    // Process payment with Interswitch
    const paymentResponse = await interswitchService.processPayment({
      billerId,
      customerId,
      amount,
      reference: `BILL-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    });
    
    if (!paymentResponse.success) {
      return res.status(500).json({
        success: false,
        error: {
          message: 'Bill payment failed',
        },
      });
    }
    
    // Create bill payment record
    const billPaymentData = {
      id: uuidv4(),
      transactionId: paymentResponse.transactionId,
      userId,
      billerId,
      billerName: validationResponse.billerName,
      billCategory: validationResponse.billCategory,
      customerId,
      customerName: validationResponse.customerName,
      amount,
      commission: 0.00, // In a real app, this would be calculated
      interswitchRef: paymentResponse.reference,
      status: 'completed',
    };
    
    const billPayment = await billService.createBillPayment(billPaymentData);
    
    // Update account balance
    await accountService.updateAccountBalance(accountId, -amount);
    
    res.status(201).json({
      success: true,
      message: 'Bill payment processed successfully',
      data: billPayment,
    });
  } catch (error) {
    console.error('Error processing bill payment:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to process bill payment',
      },
    });
  }
};