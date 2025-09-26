"use client";

import { useState } from "react";
import { useWishlist } from "@/contexts/WishlistContext";
import { useAuth } from "@/contexts/AuthContext";

interface WishlistButtonProps {
  productId: string;
  variant?: 'default' | 'icon' | 'text';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showToast?: boolean;
}

export default function WishlistButton({ 
  productId, 
  variant = 'default', 
  size = 'md',
  className = '',
  showToast = true 
}: WishlistButtonProps) {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const inWishlist = isInWishlist(productId);

  const handleClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      setShowLoginPrompt(true);
      setTimeout(() => setShowLoginPrompt(false), 3000);
      return;
    }

    setIsLoading(true);
    try {
      const success = await toggleWishlist(productId);
      if (success && showToast) {
        // You could add a toast notification here
        console.log(inWishlist ? 'Removed from wishlist' : 'Added to wishlist');
      }
    } catch (error) {
      console.error('Error toggling wishlist:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Size classes
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
  };

  // Icon size classes
  const iconSizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  // Base button classes
  const baseClasses = `
    relative inline-flex items-center justify-center
    transition-all duration-200 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    ${sizeClasses[size]}
  `;

  // Variant-specific classes
  const variantClasses = {
    default: `
      rounded-full border-2 
      ${inWishlist 
        ? 'bg-red-500 border-red-500 text-white hover:bg-red-600' 
        : 'bg-white border-gray-300 text-gray-600 hover:border-red-500 hover:text-red-500'
      }
    `,
    icon: `
      rounded-full
      ${inWishlist 
        ? 'text-red-500 hover:text-red-600' 
        : 'text-gray-400 hover:text-red-500'
      }
    `,
    text: `
      rounded-lg px-4 py-2 font-medium
      ${inWishlist 
        ? 'bg-red-500 text-white hover:bg-red-600' 
        : 'bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-600'
      }
    `,
  };

  const buttonContent = () => {
    if (isLoading) {
      return (
        <div className="animate-spin rounded-full border-2 border-current border-t-transparent w-4 h-4" />
      );
    }

    switch (variant) {
      case 'icon':
        return (
          <svg 
            className={iconSizeClasses[size]} 
            fill={inWishlist ? 'currentColor' : 'none'} 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
            />
          </svg>
        );
      
      case 'text':
        return (
          <span className="flex items-center gap-2">
            <svg 
              className="w-4 h-4" 
              fill={inWishlist ? 'currentColor' : 'none'} 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
              />
            </svg>
            {inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
          </span>
        );
      
      default:
        return (
          <svg 
            className={iconSizeClasses[size]} 
            fill={inWishlist ? 'currentColor' : 'none'} 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
            />
          </svg>
        );
    }
  };

  return (
    <div className="relative">
      <button
        onClick={handleClick}
        disabled={isLoading}
        className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        {buttonContent()}
      </button>

      {/* Login Prompt Tooltip */}
      {showLoginPrompt && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap z-50">
          Please login to add to wishlist
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
        </div>
      )}

      {/* Wishlist Animation */}
      {inWishlist && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-20"></div>
        </div>
      )}
    </div>
  );
}
