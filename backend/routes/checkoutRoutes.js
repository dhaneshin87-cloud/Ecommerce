const express = require('express');
const { body } = require('express-validator');
const { processCheckout, getCheckoutSummary } = require('../controllers/checkoutController');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/checkout
// @desc    Process checkout - reduce stock and clear cart
// @access  Private
router.post('/checkout', [
  auth,
  body('items').isArray({ min: 1 }).withMessage('Cart items array is required'),
  body('items.*.productId').isInt({ min: 1 }).withMessage('Valid product ID is required'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Valid quantity is required'),
  body('shippingAddress.firstName').notEmpty().withMessage('First name is required'),
  body('shippingAddress.lastName').notEmpty().withMessage('Last name is required'),
  body('shippingAddress.email').isEmail().withMessage('Valid email is required'),
  body('shippingAddress.phone').notEmpty().withMessage('Phone number is required'),
  body('shippingAddress.address').notEmpty().withMessage('Address is required'),
  body('shippingAddress.city').notEmpty().withMessage('City is required'),
  body('shippingAddress.state').notEmpty().withMessage('State is required'),
  body('shippingAddress.zipCode').notEmpty().withMessage('Zip code is required'),
  body('paymentMethod').isIn(['credit_card', 'paypal', 'cash_on_delivery']).withMessage('Valid payment method is required'),
  body('totalAmount').isFloat({ min: 0 }).withMessage('Valid total amount is required')
], processCheckout);

// @route   POST /api/checkout/summary
// @desc    Get checkout summary (cart total, items, etc.)
// @access  Private
router.post('/summary', [
  auth,
  body('items').isArray({ min: 1 }).withMessage('Cart items array is required'),
  body('items.*.productId').isInt({ min: 1 }).withMessage('Valid product ID is required'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Valid quantity is required')
], getCheckoutSummary);

module.exports = router;
