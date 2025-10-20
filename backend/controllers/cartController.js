const { validationResult } = require('express-validator');
const prisma = require('../lib/prisma');

// @desc    Get user's cart
// @access  Private
const getCart = async (req, res) => {
  try {
    const cartItems = await prisma.cart.findMany({
      where: { userId: req.user.id },
      include: {
        product: true
      }
    });
    
    let totalPrice = 0;
    const cart = cartItems.map(item => {
      const itemTotal = parseFloat(item.product.price) * item.quantity;
      totalPrice += itemTotal;
      
      return {
        id: item.id,
        product: {
          id: item.product.id,
          name: item.product.name,
          description: item.product.description,
          price: item.product.price,
          stock: item.product.stock,
          imageUrl: item.product.imageUrl
        },
        quantity: item.quantity,
        itemTotal: itemTotal
      };
    });

    res.json({
      cart,
      totalPrice: parseFloat(totalPrice.toFixed(2)),
      totalItems: cartItems.reduce((sum, item) => sum + item.quantity, 0)
    });
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({ message: 'Server error while fetching cart' });
  }
};

// @desc    Add item to cart
// @access  Private
const addToCart = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { productId, quantity } = req.body;
    const userId = req.user.id;

    // Check if product exists
    const product = await prisma.product.findUnique({
      where: { id: parseInt(productId) }
    });

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if item already exists in cart
    const existingCartItem = await prisma.cart.findFirst({
      where: {
        userId: userId,
        productId: parseInt(productId)
      }
    });

    if (existingCartItem) {
      // Update quantity
      const updatedCartItem = await prisma.cart.update({
        where: { id: existingCartItem.id },
        data: { quantity: existingCartItem.quantity + parseInt(quantity) },
        include: {
          product: true
        }
      });

      return res.json({
        message: 'Cart updated successfully',
        cartItem: updatedCartItem
      });
    } else {
      // Create new cart item
      const newCartItem = await prisma.cart.create({
        data: {
          userId: userId,
          productId: parseInt(productId),
          quantity: parseInt(quantity)
        },
        include: {
          product: true
        }
      });

      return res.status(201).json({
        message: 'Item added to cart successfully',
        cartItem: newCartItem
      });
    }
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ message: 'Server error while adding to cart' });
  }
};

// @desc    Update cart item quantity
// @access  Private
const updateCartItem = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { quantity } = req.body;
    const cartItemId = parseInt(req.params.id);
    const userId = req.user.id;

    // Check if cart item exists and belongs to user
    const cartItem = await prisma.cart.findFirst({
      where: {
        id: cartItemId,
        userId: userId
      }
    });

    if (!cartItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    if (parseInt(quantity) <= 0) {
      // Remove item from cart
      await prisma.cart.delete({
        where: { id: cartItemId }
      });

      return res.json({ message: 'Item removed from cart successfully' });
    }

    // Update quantity
    const updatedCartItem = await prisma.cart.update({
      where: { id: cartItemId },
      data: { quantity: parseInt(quantity) },
      include: {
        product: true
      }
    });

    res.json({
      message: 'Cart item updated successfully',
      cartItem: updatedCartItem
    });
  } catch (error) {
    console.error('Update cart item error:', error);
    res.status(500).json({ message: 'Server error while updating cart item' });
  }
};

// @desc    Remove item from cart
// @access  Private
const removeFromCart = async (req, res) => {
  try {
    const cartItemId = parseInt(req.params.id);
    const userId = req.user.id;

    // Check if cart item exists and belongs to user
    const cartItem = await prisma.cart.findFirst({
      where: {
        id: cartItemId,
        userId: userId
      }
    });

    if (!cartItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    await prisma.cart.delete({
      where: { id: cartItemId }
    });

    res.json({ message: 'Item removed from cart successfully' });
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({ message: 'Server error while removing from cart' });
  }
};

// @desc    Clear entire cart
// @access  Private
const clearCart = async (req, res) => {
  try {
    const userId = req.user.id;

    await prisma.cart.deleteMany({
      where: { userId: userId }
    });

    res.json({ message: 'Cart cleared successfully' });
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({ message: 'Server error while clearing cart' });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};
