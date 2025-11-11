const express = require('express');
const router = express.Router();
const { body, query, param } = require('express-validator');

// Import middleware
const { authenticate } = require('../middleware/authenticate.middleware');
const { handleValidation } = require('../middleware/validate.middleware');
const { apiRateLimiter, strictRateLimiter } = require('../middleware/rateLimit.middleware');

// Import controllers
const transactionController = require('../controllers/transaction.controller');

/**
 * @swagger
 * tags:
 *   name: Transactions
 *   description: Funds transfer and transaction management
 */

/**
 * @swagger
 * /api/v1/transactions:
 *   get:
 *     summary: Get transaction history for the authenticated user
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Transaction history
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/', apiRateLimiter, authenticate, transactionController.getTransactionHistory);

/**
 * @swagger
 * /api/v1/transactions/{transactionId}:
 *   get:
 *     summary: Get a specific transaction by ID
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: transactionId
 *         required: true
 *         schema:
 *           type: string
 *         description: Transaction ID
 *     responses:
 *       200:
 *         description: Transaction details
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Transaction not found
 *       500:
 *         description: Server error
 */
router.get('/:transactionId', apiRateLimiter, authenticate, transactionController.getTransaction);

/**
 * @swagger
 * /api/v1/transactions/transfer:
 *   post:
 *     summary: Initiate a funds transfer
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - sourceAccountId
 *               - destinationAccount
 *               - amount
 *             properties:
 *               sourceAccountId:
 *                 type: string
 *               destinationAccount:
 *                 type: string
 *               destinationBankCode:
 *                 type: string
 *               amount:
 *                 type: number
 *               narration:
 *                 type: string
 *     responses:
 *       201:
 *         description: Transfer initiated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/transfer', strictRateLimiter, authenticate, transactionController.initiateTransfer);

/**
 * @swagger
 * /api/v1/transactions/validate-account:
 *   get:
 *     summary: Validate a destination account number
 *     tags: [Transactions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: accountNumber
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: bankCode
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Account validation result
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/validate-account', apiRateLimiter, authenticate, transactionController.validateAccount);

module.exports = router;