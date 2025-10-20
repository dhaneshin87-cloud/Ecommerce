import React, { createContext, useContext, useState, useEffect } from 'react';
import { cartAPI } from '../services/api';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCartItems();
  }, []);

  const loadCartItems = async () => {
    try {
      setLoading(true);
      const response = await cartAPI.list();
      setCartItems(response.items || []);
    } catch (error) {
      console.error('Failed to load cart items:', error);
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product, quantity = 1) => {
    try {
      await cartAPI.addItem(product.id, quantity);
    } catch (error) {
      console.error('Failed to add item to cart:', error);
      setCartItems(prevItems => {
        const existingItem = prevItems.find(item => item.productId === product.id);
        
        if (existingItem) {
          return prevItems.map(item =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          return [...prevItems, { 
            id: Date.now(), 
            productId: product.id, 
            product, 
            quantity 
          }];
        }
      });
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      await cartAPI.deleteItem(cartItemId);
    } catch (error) {
      console.error('Failed to remove item from cart:', error);
      setCartItems(prevItems => prevItems.filter(item => item.id !== cartItemId));
    }
  };

  const updateQuantity = async (cartItemId, quantity) => {
    if (quantity <= 0) {
      await removeFromCart(cartItemId);
    } else {
      try {
        await cartAPI.updateItem(cartItemId, quantity);
      } catch (error) {
        console.error('Failed to update cart item quantity:', error);
        setCartItems(prevItems =>
          prevItems.map(item =>
            item.id === cartItemId ? { ...item, quantity } : item
          )
        );
      }
    }
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cart');
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const price = item.product ? item.product.price : item.price;
      return total + (price * item.quantity);
    }, 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems,
    loading
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}
