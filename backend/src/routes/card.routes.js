const express = require('express');
const router = express.Router();

// Import middleware
const { authenticate } = require('../middleware/authenticate.middleware');
const { apiRateLimiter } = require('../middleware/rateLimit.middleware');

// Import controllers
const cardController = require('../controllers/card.controller');

/**
 * @swagger
 * tags:
 *   name: Cards
 *   description: ATM card management
 */

/**
 * @swagger
 * /api/v1/cards:
 *   get:
 *     summary: Get all cards for the authenticated user
 *     tags: [Cards]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user cards
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/', apiRateLimiter, authenticate, cardController.getCards);

/**
 * @swagger
 * /api/v1/cards/request:
 *   post:
 *     summary: Request a new ATM card
 *     tags: [Cards]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cardType
 *               - accountId
 *             properties:
 *               cardType:
 *                 type: string
 *                 enum: [verve, mastercard, visa]
 *               accountId:
 *                 type: string
 *               nameOnCard:
 *                 type: string
 *               deliveryAddress:
 *                 type: string
 *     responses:
 *       201:
 *         description: Card request submitted successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/request', apiRateLimiter, authenticate, cardController.requestCard);

/**
 * @swagger
 * /api/v1/cards/{cardId}/activate:
 *   post:
 *     summary: Activate an ATM card
 *     tags: [Cards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: cardId
 *         required: true
 *         schema:
 *           type: string
 *         description: Card ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - pin
 *             properties:
 *               pin:
 *                 type: string
 *                 minLength: 4
 *                 maxLength: 4
 *     responses:
 *       200:
 *         description: Card activated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Card not found
 *       500:
 *         description: Server error
 */
router.post('/:cardId/activate', apiRateLimiter, authenticate, cardController.activateCard);

/**
 * @swagger
 * /api/v1/cards/{cardId}/block:
 *   post:
 *     summary: Block an ATM card
 *     tags: [Cards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: cardId
 *         required: true
 *         schema:
 *           type: string
 *         description: Card ID
 *     responses:
 *       200:
 *         description: Card blocked successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Card not found
 *       500:
 *         description: Server error
 */
router.post('/:cardId/block', apiRateLimiter, authenticate, cardController.blockCard);

/**
 * @swagger
 * /api/v1/cards/{cardId}/unblock:
 *   post:
 *     summary: Unblock an ATM card
 *     tags: [Cards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: cardId
 *         required: true
 *         schema:
 *           type: string
 *         description: Card ID
 *     responses:
 *       200:
 *         description: Card unblocked successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Card not found
 *       500:
 *         description: Server error
 */
router.post('/:cardId/unblock', apiRateLimiter, authenticate, cardController.unblockCard);

module.exports = router;