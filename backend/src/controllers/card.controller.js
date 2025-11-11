const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

// Import services
const cardService = require('../services/card.service');

/**
 * Get all cards for the authenticated user
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.getCards = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Get cards from service
    const cards = await cardService.getUserCards(userId);
    
    res.status(200).json({
      success: true,
      data: cards,
    });
  } catch (error) {
    console.error('Error fetching cards:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch cards',
      },
    });
  }
};

/**
 * Request a new ATM card
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.requestCard = async (req, res) => {
  try {
    const { cardType, accountId, nameOnCard, deliveryAddress } = req.body;
    const userId = req.user.id;
    
    // Validate card type
    if (!['verve', 'mastercard', 'visa'].includes(cardType)) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Invalid card type. Must be verve, mastercard, or visa',
        },
      });
    }
    
    // Create card request
    const cardData = {
      id: uuidv4(),
      userId,
      accountId,
      cardType,
      nameOnCard: nameOnCard || `${req.user.firstName} ${req.user.lastName}`,
      deliveryAddress,
      cardStatus: 'requested',
      maskedPan: this.generateMaskedPan(), // Generate masked PAN for display
    };
    
    const card = await cardService.createCard(cardData);
    
    res.status(201).json({
      success: true,
      message: 'Card request submitted successfully',
      data: card,
    });
  } catch (error) {
    console.error('Error requesting card:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to request card',
      },
    });
  }
};

/**
 * Activate an ATM card
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.activateCard = async (req, res) => {
  try {
    const { cardId } = req.params;
    const { pin } = req.body;
    const userId = req.user.id;
    
    // Validate PIN
    if (!pin || pin.length !== 4 || !/^\d{4}$/.test(pin)) {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Invalid PIN. Must be exactly 4 digits',
        },
      });
    }
    
    // Get card
    const card = await cardService.getCardById(cardId, userId);
    if (!card) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Card not found',
        },
      });
    }
    
    // Hash PIN
    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 12;
    const hashedPin = await bcrypt.hash(pin, saltRounds);
    
    // Activate card
    const updatedCard = await cardService.activateCard(cardId, hashedPin);
    
    res.status(200).json({
      success: true,
      message: 'Card activated successfully',
      data: updatedCard,
    });
  } catch (error) {
    console.error('Error activating card:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to activate card',
      },
    });
  }
};

/**
 * Block an ATM card
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.blockCard = async (req, res) => {
  try {
    const { cardId } = req.params;
    const userId = req.user.id;
    
    // Get card
    const card = await cardService.getCardById(cardId, userId);
    if (!card) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Card not found',
        },
      });
    }
    
    // Block card
    const updatedCard = await cardService.updateCardStatus(cardId, 'blocked');
    
    res.status(200).json({
      success: true,
      message: 'Card blocked successfully',
      data: updatedCard,
    });
  } catch (error) {
    console.error('Error blocking card:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to block card',
      },
    });
  }
};

/**
 * Unblock an ATM card
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
exports.unblockCard = async (req, res) => {
  try {
    const { cardId } = req.params;
    const userId = req.user.id;
    
    // Get card
    const card = await cardService.getCardById(cardId, userId);
    if (!card) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Card not found',
        },
      });
    }
    
    // Unblock card
    const updatedCard = await cardService.updateCardStatus(cardId, 'active');
    
    res.status(200).json({
      success: true,
      message: 'Card unblocked successfully',
      data: updatedCard,
    });
  } catch (error) {
    console.error('Error unblocking card:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to unblock card',
      },
    });
  }
};

/**
 * Generate a masked PAN (Primary Account Number) for display
 * @returns {string} Masked PAN
 */
exports.generateMaskedPan = () => {
  // Generate a mock 16-digit card number
  let cardNumber = '';
  for (let i = 0; i < 16; i++) {
    cardNumber += Math.floor(Math.random() * 10);
  }
  
  // Mask all but last 4 digits
  return '*'.repeat(12) + cardNumber.substring(12);
};