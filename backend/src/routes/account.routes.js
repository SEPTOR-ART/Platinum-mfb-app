const express = require('express');
const router = express.Router();

// Import middleware
const { authenticate } = require('../middleware/authenticate.middleware');
const { handleValidation } = require('../middleware/validate.middleware');
const { apiRateLimiter } = require('../middleware/rateLimit.middleware');

// Import controllers
const accountController = require('../controllers/account.controller');

/**
 * @swagger
 * tags:
 *   name: Accounts
 *   description: Account management
 */

/**
 * @swagger
 * /api/v1/accounts:
 *   get:
 *     summary: Get all accounts for the authenticated user
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user accounts
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/', apiRateLimiter, authenticate, accountController.getAccounts);

/**
 * @swagger
 * /api/v1/accounts/{accountId}:
 *   get:
 *     summary: Get a specific account by ID
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: accountId
 *         required: true
 *         schema:
 *           type: string
 *         description: Account ID
 *     responses:
 *       200:
 *         description: Account details
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Account not found
 *       500:
 *         description: Server error
 */
router.get('/:accountId', apiRateLimiter, authenticate, accountController.getAccount);

/**
 * @swagger
 * /api/v1/accounts/create:
 *   post:
 *     summary: Create a new account
 *     tags: [Accounts]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - accountType
 *             properties:
 *               accountType:
 *                 type: string
 *                 enum: [savings, current]
 *               initialDeposit:
 *                 type: number
 *     responses:
 *       201:
 *         description: Account created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/create', apiRateLimiter, authenticate, accountController.createAccount);

module.exports = router;