"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { WishlistItem, WishlistContextType } from "@/types/wishlist";
import { useAuth } from "@/contexts/AuthContext";
import { searchableProducts } from "@/lib/search";

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

interface WishlistProviderProps {
  children: ReactNode;
}

export function WishlistProvider({ children }: WishlistProviderProps) {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user, isAuthenticated } = useAuth();

  // Initialize wishlist on mount
  useEffect(() => {
    initializeWishlist();
  }, [user, isAuthenticated]);

  const initializeWishlist = async () => {
    try {
      setIsLoading(true);
      
      if (isAuthenticated && user) {
        // For authenticated users, load from localStorage with user prefix
        const savedWishlist = localStorage.getItem(`wishlist_${user.id}`);
        if (savedWishlist) {
          const wishlistData = JSON.parse(savedWishlist);
          setItems(wishlistData);
        }
      } else {
        // For guest users, load from general localStorage
        const savedWishlist = localStorage.getItem('wishlist_guest');
        if (savedWishlist) {
          const wishlistData = JSON.parse(savedWishlist);
          setItems(wishlistData);
        }
      }
    } catch (error) {
      console.error('Error initializing wishlist:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Save wishlist to localStorage
  const saveWishlist = (wishlistItems: WishlistItem[]) => {
    try {
      const storageKey = isAuthenticated && user ? `wishlist_${user.id}` : 'wishlist_guest';
      localStorage.setItem(storageKey, JSON.stringify(wishlistItems));
    } catch (error) {
      console.error('Error saving wishlist:', error);
    }
  };

  // Add product to wishlist
  const addToWishlist = async (productId: string): Promise<boolean> => {
    try {
      // Check if already in wishlist
      if (isInWishlist(productId)) {
        return false;
      }

      // Find product in our mock data
      const product = searchableProducts.find(p => p.id === productId);
      if (!product) {
        console.error('Product not found:', productId);
        return false;
      }

      // Create wishlist item
      const wishlistItem: WishlistItem = {
        id: `wishlist-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        productId: product.id,
        userId: user?.id,
        addedAt: new Date(),
        product: {
          id: product.id,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          images: product.images,
          category: product.category,
          brand: product.brand,
          rating: product.rating,
          reviewCount: product.reviewCount,
          inStock: product.inStock,
          freeShipping: product.freeShipping,
          seller: product.seller,
        },
      };

      const updatedItems = [...items, wishlistItem];
      setItems(updatedItems);
      saveWishlist(updatedItems);
      
      return true;
    } catch (error) {
      console.error('Error adding to wishlist:', error);
      return false;
    }
  };

  // Remove product from wishlist
  const removeFromWishlist = async (productId: string): Promise<boolean> => {
    try {
      const updatedItems = items.filter(item => item.productId !== productId);
      setItems(updatedItems);
      saveWishlist(updatedItems);
      return true;
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      return false;
    }
  };

  // Check if product is in wishlist
  const isInWishlist = (productId: string): boolean => {
    return items.some(item => item.productId === productId);
  };

  // Get total item count
  const getItemCount = (): number => {
    return items.length;
  };

  // Clear entire wishlist
  const clearWishlist = async (): Promise<boolean> => {
    try {
      setItems([]);
      saveWishlist([]);
      return true;
    } catch (error) {
      console.error('Error clearing wishlist:', error);
      return false;
    }
  };

  // Toggle product in wishlist
  const toggleWishlist = async (productId: string): Promise<boolean> => {
    if (isInWishlist(productId)) {
      return await removeFromWishlist(productId);
    } else {
      return await addToWishlist(productId);
    }
  };

  const value: WishlistContextType = {
    items,
    isLoading,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    getItemCount,
    clearWishlist,
    toggleWishlist,
  };

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

// Custom hook to use wishlist context
export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};

// Hook for wishlist stats
export const useWishlistStats = () => {
  const { items } = useWishlist();

  const stats = {
    totalItems: items.length,
    totalValue: items.reduce((sum, item) => sum + item.product.price, 0),
    categories: items.reduce((acc, item) => {
      acc[item.product.category] = (acc[item.product.category] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number }),
    brands: items.reduce((acc, item) => {
      acc[item.product.brand] = (acc[item.product.brand] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number }),
    averagePrice: items.length > 0 ? items.reduce((sum, item) => sum + item.product.price, 0) / items.length : 0,
    inStockItems: items.filter(item => item.product.inStock).length,
    outOfStockItems: items.filter(item => !item.product.inStock).length,
  };

  return stats;
};
