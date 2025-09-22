"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { CartItem, CartSummary, ShippingAddress, PaymentMethod } from '@/types/cart';

interface CartContextType {
  // Cart State
  items: CartItem[];
  summary: CartSummary;
  isLoading: boolean;
  
  // Cart Actions
  addItem: (item: Omit<CartItem, 'id' | 'quantity'>, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Checkout State
  shippingAddress: ShippingAddress | null;
  billingAddress: ShippingAddress | null;
  paymentMethod: PaymentMethod | null;
  
  // Checkout Actions
  setShippingAddress: (address: ShippingAddress) => void;
  setBillingAddress: (address: ShippingAddress) => void;
  setPaymentMethod: (method: PaymentMethod) => void;
  
  // Utility
  getItemCount: () => number;
  getItemById: (itemId: string) => CartItem | undefined;
  isInCart: (productId: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Tax and shipping calculation constants
const TAX_RATE = 0.08; // 8% tax
const FREE_SHIPPING_THRESHOLD = 50;
const STANDARD_SHIPPING_RATE = 5.99;

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress | null>(null);
  const [billingAddress, setBillingAddress] = useState<ShippingAddress | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('go-shop-cart');
    const savedShipping = localStorage.getItem('go-shop-shipping-address');
    const savedBilling = localStorage.getItem('go-shop-billing-address');
    const savedPayment = localStorage.getItem('go-shop-payment-method');

    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }

    if (savedShipping) {
      try {
        setShippingAddress(JSON.parse(savedShipping));
      } catch (error) {
        console.error('Error loading shipping address from localStorage:', error);
      }
    }

    if (savedBilling) {
      try {
        setBillingAddress(JSON.parse(savedBilling));
      } catch (error) {
        console.error('Error loading billing address from localStorage:', error);
      }
    }

    if (savedPayment) {
      try {
        setPaymentMethod(JSON.parse(savedPayment));
      } catch (error) {
        console.error('Error loading payment method from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('go-shop-cart', JSON.stringify(items));
  }, [items]);

  // Save addresses and payment method to localStorage
  useEffect(() => {
    if (shippingAddress) {
      localStorage.setItem('go-shop-shipping-address', JSON.stringify(shippingAddress));
    }
  }, [shippingAddress]);

  useEffect(() => {
    if (billingAddress) {
      localStorage.setItem('go-shop-billing-address', JSON.stringify(billingAddress));
    }
  }, [billingAddress]);

  useEffect(() => {
    if (paymentMethod) {
      localStorage.setItem('go-shop-payment-method', JSON.stringify(paymentMethod));
    }
  }, [paymentMethod]);

  // Calculate cart summary
  const summary: CartSummary = React.useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_RATE;
    const tax = subtotal * TAX_RATE;
    const discount = 0; // Can be implemented later for coupons
    const total = subtotal + shipping + tax - discount;
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      subtotal: Math.round(subtotal * 100) / 100,
      shipping: Math.round(shipping * 100) / 100,
      tax: Math.round(tax * 100) / 100,
      discount: Math.round(discount * 100) / 100,
      total: Math.round(total * 100) / 100,
      itemCount,
    };
  }, [items]);

  const addItem = (newItem: Omit<CartItem, 'id' | 'quantity'>, quantity = 1) => {
    setIsLoading(true);
    
    // Check if item already exists (same product and variant)
    const existingItemIndex = items.findIndex(item => 
      item.productId === newItem.productId &&
      JSON.stringify(item.variant) === JSON.stringify(newItem.variant)
    );

    if (existingItemIndex > -1) {
      // Update existing item quantity
      const updatedItems = [...items];
      const existingItem = updatedItems[existingItemIndex];
      const newQuantity = Math.min(existingItem.quantity + quantity, existingItem.maxQuantity);
      updatedItems[existingItemIndex] = { ...existingItem, quantity: newQuantity };
      setItems(updatedItems);
    } else {
      // Add new item
      const cartItem: CartItem = {
        ...newItem,
        id: `${newItem.productId}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        quantity: Math.min(quantity, newItem.maxQuantity),
      };
      setItems(prev => [...prev, cartItem]);
    }

    setIsLoading(false);
  };

  const removeItem = (itemId: string) => {
    setItems(prev => prev.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }

    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, quantity: Math.min(quantity, item.maxQuantity) };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('go-shop-cart');
  };

  const getItemCount = () => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  };

  const getItemById = (itemId: string) => {
    return items.find(item => item.id === itemId);
  };

  const isInCart = (productId: string) => {
    return items.some(item => item.productId === productId);
  };

  const value: CartContextType = {
    // Cart State
    items,
    summary,
    isLoading,
    
    // Cart Actions
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    
    // Checkout State
    shippingAddress,
    billingAddress,
    paymentMethod,
    
    // Checkout Actions
    setShippingAddress,
    setBillingAddress,
    setPaymentMethod,
    
    // Utility
    getItemCount,
    getItemById,
    isInCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
