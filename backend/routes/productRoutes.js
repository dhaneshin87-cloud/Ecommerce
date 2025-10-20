const express = require('express');
const { body } = require('express-validator');
const { getProducts, getProductById, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const auth = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/products
// @desc    Get all products with pagination
// @access  Public
router.get('/list', getProducts);

// @route   GET /api/products/:id
// @desc    Get single product by ID
// @access  Public
router.get('/detail/:id', getProductById);

// @route   POST /api/products
// @desc    Create a new product
// @access  Private (Admin only)
router.post('/create', [
  auth,
  body('name').trim().isLength({ min: 2 }).withMessage('Product name must be at least 2 characters long'),
  body('description').trim().isLength({ min: 10 }).withMessage('Product description must be at least 10 characters long'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('stock').isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('imageUrl').optional().isURL().withMessage('Image URL must be a valid URL')
], createProduct);

// @route   PUT /api/products/:id
// @desc    Update a product
// @access  Private (Admin only)
router.put('/update/:id', [
  auth,
  body('name').optional().trim().isLength({ min: 2 }).withMessage('Product name must be at least 2 characters long'),
  body('description').optional().trim().isLength({ min: 10 }).withMessage('Product description must be at least 10 characters long'),
  body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('stock').optional().isInt({ min: 0 }).withMessage('Stock must be a non-negative integer'),
  body('imageUrl').optional().isURL().withMessage('Image URL must be a valid URL')
], updateProduct);

// @route   DELETE /api/products/:id
// @desc    Delete a product
// @access  Private (Admin only)
router.delete('/delete/:id', auth, deleteProduct);

module.exports = router;
