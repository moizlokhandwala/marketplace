"use client";

import { useState } from "react";
import { useCart } from "@/contexts/CartContext";
import { CartItem } from "@/types/cart";

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    inStock: boolean;
    maxQuantity: number;
    seller: {
      id: string;
      name: string;
    };
  };
  variant?: {
    size?: string;
    color?: string;
    style?: string;
  };
  quantity?: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showQuantitySelector?: boolean;
}

export default function AddToCartButton({
  product,
  variant,
  quantity = 1,
  className = "",
  size = 'md',
  showQuantitySelector = false,
}: AddToCartButtonProps) {
  const { addItem, isInCart, getItemCount } = useCart();
  const [selectedQuantity, setSelectedQuantity] = useState(quantity);
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddToCart = async () => {
    if (!product.inStock) return;

    setIsAdding(true);

    const cartItem: Omit<CartItem, 'id' | 'quantity'> = {
      productId: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      variant,
      seller: product.seller,
      inStock: product.inStock,
      maxQuantity: product.maxQuantity,
    };

    addItem(cartItem, selectedQuantity);

    // Show success animation
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 2000);

    setIsAdding(false);
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
  };

  const buttonClass = `
    ${sizeClasses[size]}
    font-medium rounded-xl transition-all duration-200 transform
    ${!product.inStock 
      ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
      : showSuccess
        ? 'bg-green-500 text-white'
        : 'bg-brand-gradient text-white hover:shadow-lg hover:scale-105 hover:shadow-yellow-200'
    }
    ${className}
  `.trim();

  if (!product.inStock) {
    return (
      <button disabled className={buttonClass}>
        Out of Stock
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      {showQuantitySelector && (
        <div className="flex items-center border border-gray-300 rounded-lg">
          <button
            onClick={() => setSelectedQuantity(Math.max(1, selectedQuantity - 1))}
            className="px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 transition-colors"
            disabled={selectedQuantity <= 1}
          >
            -
          </button>
          <span className="px-4 py-2 border-x border-gray-300 bg-gray-50 font-medium">
            {selectedQuantity}
          </span>
          <button
            onClick={() => setSelectedQuantity(Math.min(product.maxQuantity, selectedQuantity + 1))}
            className="px-3 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 transition-colors"
            disabled={selectedQuantity >= product.maxQuantity}
          >
            +
          </button>
        </div>
      )}

      <button
        onClick={handleAddToCart}
        disabled={isAdding || !product.inStock}
        className={buttonClass}
      >
        {isAdding ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Adding...
          </div>
        ) : showSuccess ? (
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Added to Cart!
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.293 2.293c-.39.39-.39 1.024 0 1.414L6 17h11M7 13v4a2 2 0 002 2h6a2 2 0 002-2v-4" />
            </svg>
            Add to Cart
          </div>
        )}
      </button>

      {isInCart(product.id) && (
        <span className="text-sm text-green-600 font-medium">
          ✓ In Cart ({getItemCount()})
        </span>
      )}
    </div>
  );
}
