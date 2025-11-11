const express = require('express');
const router = express.Router();

// Import middleware
const { authenticate } = require('../middleware/authenticate.middleware');
const { apiRateLimiter } = require('../middleware/rateLimit.middleware');

// Import controllers
const billController = require('../controllers/bill.controller');

/**
 * @swagger
 * tags:
 *   name: Bills
 *   description: Bill payment and management
 */

/**
 * @swagger
 * /api/v1/bills/categories:
 *   get:
 *     summary: Get bill payment categories
 *     tags: [Bills]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of bill categories
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/categories', apiRateLimiter, authenticate, billController.getCategories);

/**
 * @swagger
 * /api/v1/bills/billers/{category}:
 *   get:
 *     summary: Get billers by category
 *     tags: [Bills]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: category
 *         required: true
 *         schema:
 *           type: string
 *         description: Bill category
 *     responses:
 *       200:
 *         description: List of billers in the category
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/billers/:category', apiRateLimiter, authenticate, billController.getBillersByCategory);

/**
 * @swagger
 * /api/v1/bills/validate-customer:
 *   post:
 *     summary: Validate customer details for bill payment
 *     tags: [Bills]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - billerId
 *               - customerId
 *             properties:
 *               billerId:
 *                 type: string
 *               customerId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Customer validation result
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/validate-customer', apiRateLimiter, authenticate, billController.validateCustomer);

/**
 * @swagger
 * /api/v1/bills/pay:
 *   post:
 *     summary: Process a bill payment
 *     tags: [Bills]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - billerId
 *               - customerId
 *               - amount
 *               - accountId
 *             properties:
 *               billerId:
 *                 type: string
 *               customerId:
 *                 type: string
 *               amount:
 *                 type: number
 *               accountId:
 *                 type: string
 *               narration:
 *                 type: string
 *     responses:
 *       201:
 *         description: Bill payment processed successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/pay', apiRateLimiter, authenticate, billController.processPayment);

module.exports = router;