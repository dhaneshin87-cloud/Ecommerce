const prisma = require('../lib/prisma');

// @desc    Process checkout - reduce stock and clear cart
// @access  Private
const processCheckout = async (req, res) => {
  try {
    // Extract data from request body
    const { 
      items: cartItems, 
      shippingAddress, 
      paymentMethod, 
      paymentDetails, 
      totalAmount: frontendTotal 
    } = req.body;
    
    // Validate required data
    if (!cartItems || cartItems.length === 0) {
      throw new Error('Cart is empty');
    }
    
    if (!shippingAddress) {
      throw new Error('Shipping address is required');
    }
    
    if (!paymentMethod) {
      throw new Error('Payment method is required');
    }

    // Use Prisma transaction
    const result = await prisma.$transaction(async (tx) => {
      // Verify all products exist and have sufficient stock
      const productIds = cartItems.map(item => parseInt(item.productId));
      const products = await tx.product.findMany({
        where: { id: { in: productIds } }
      });

      if (products.length !== productIds.length) {
        throw new Error('One or more products not found');
      }

      // Calculate subtotal and prepare stock updates
      let subtotal = 0;
      const stockUpdates = [];

      for (const item of cartItems) {
        const product = products.find(p => p.id === parseInt(item.productId));
        if (!product) {
          throw new Error(`Product with ID ${item.productId} not found`);
        }

        if (product.stock < item.quantity) {
          throw new Error(`Insufficient stock for product: ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`);
        }

        // Convert Prisma Decimal to number safely
        const price = typeof product.price?.toNumber === 'function' ? product.price.toNumber() : Number(product.price);
        const itemTotal = +(price * item.quantity).toFixed(2);
        subtotal = +(subtotal + itemTotal).toFixed(2);

        stockUpdates.push({
          where: { id: product.id },
          data: { stock: product.stock - item.quantity }
        });
      }

      // Compute tax consistently with summary
      const taxRate = 0.08;
      const tax = +(subtotal * taxRate).toFixed(2);
      const calculatedTotal = +(subtotal + tax).toFixed(2);

      // Verify total amount matches (within small tolerance)
      const tolerance = 0.01;
      const receivedTotal = Number(frontendTotal);
      if (Math.abs(calculatedTotal - receivedTotal) > tolerance) {
        throw new Error(`Total amount mismatch. Calculated: ${calculatedTotal}, Received: ${frontendTotal}`);
      }

      // Update stock for all products
      for (const update of stockUpdates) {
        await tx.product.update(update);
      }

      // Clear user's cart
      await tx.cart.deleteMany({
        where: { userId: req.user.id }
      });

      return {
        success: true,
        totalAmount: calculatedTotal,
        itemsProcessed: cartItems.length
      };
    });

    // Here you would typically:
    // 1. Process payment with payment gateway
    // 2. Create order record
    // 3. Send confirmation email
    // 4. Update inventory management system

    res.json({
      message: 'Checkout processed successfully',
      orderDetails: {
        totalAmount: result.totalAmount,
        itemsProcessed: result.itemsProcessed,
        shippingAddress,
        paymentMethod,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Checkout error:', error);
    
    // Handle specific error types
    if (error.message.includes('Insufficient stock')) {
      return res.status(400).json({ 
        message: 'Checkout failed',
        error: error.message 
      });
    }
    
    if (error.message.includes('not found') || error.message.includes('Total amount mismatch')) {
      return res.status(400).json({ 
        message: 'Checkout failed',
        error: error.message 
      });
    }

    res.status(500).json({ 
      message: 'Server error during checkout',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

// @desc    Get checkout summary (cart total, items, etc.)
// @access  Private
const getCheckoutSummary = async (req, res) => {
  try {
    // Extract data from request body
    const { items: cartItems, shippingAddress, paymentMethod } = req.body;
    
    if (!cartItems || cartItems.length === 0) {
      return res.json({
        message: 'Cart is empty',
        summary: {
          totalItems: 0,
          totalAmount: 0,
          items: [],
          canCheckout: false
        }
      });
    }

    let subtotal = 0;
    let totalQuantity = 0;
    const items = [];
    const taxRate = 0.08;

    // Check stock availability and calculate totals
    for (const cartItem of cartItems) {
      const product = await prisma.product.findUnique({
        where: { id: parseInt(cartItem.productId) }
      });
      
      if (!product) {
        items.push({
          productId: cartItem.productId,
          name: 'Product no longer available',
          quantity: cartItem.quantity,
          price: 0,
          itemTotal: 0,
          available: false,
          error: 'Product no longer exists'
        });
        continue;
      }
      
      const itemTotal = parseFloat(product.price) * cartItem.quantity;
      const isAvailable = product.stock >= cartItem.quantity;
      
      subtotal += isAvailable ? itemTotal : 0;
      totalQuantity += cartItem.quantity;
      
      items.push({
        productId: product.id,
        name: product.name,
        quantity: cartItem.quantity,
        price: product.price,
        itemTotal: isAvailable ? itemTotal : 0,
        available: isAvailable,
        stockAvailable: product.stock,
        error: !isAvailable ? `Only ${product.stock} available in stock` : null
      });
    }

    const tax = subtotal * taxRate;
    const totalAmount = subtotal + tax;
    const canCheckout = items.every(item => item.available) && 
                       shippingAddress && 
                       paymentMethod;

    res.json({
      summary: {
        totalItems: items.length,
        totalQuantity,
        subtotal,
        tax,
        totalAmount,
        items,
        canCheckout,
        shippingAddress: shippingAddress || null,
        paymentMethod: paymentMethod || null
      }
    });
  } catch (error) {
    console.error('Checkout summary error:', error);
    res.status(500).json({ message: 'Server error while getting checkout summary' });
  }
};

module.exports = {
  processCheckout,
  getCheckoutSummary
};