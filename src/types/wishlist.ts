export interface WishlistItem {
  id: string;
  productId: string;
  userId?: string;
  addedAt: Date;
  product: {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    images: string[];
    category: string;
    brand: string;
    rating: number;
    reviewCount: number;
    inStock: boolean;
    freeShipping: boolean;
    seller: {
      id: string;
      name: string;
      rating: number;
    };
  };
}

export interface WishlistContextType {
  items: WishlistItem[];
  isLoading: boolean;
  addToWishlist: (productId: string) => Promise<boolean>;
  removeFromWishlist: (productId: string) => Promise<boolean>;
  isInWishlist: (productId: string) => boolean;
  getItemCount: () => number;
  clearWishlist: () => Promise<boolean>;
  toggleWishlist: (productId: string) => Promise<boolean>;
}

export interface WishlistStats {
  totalItems: number;
  totalValue: number;
  categories: { [key: string]: number };
  brands: { [key: string]: number };
  averagePrice: number;
  inStockItems: number;
  outOfStockItems: number;
}

export interface WishlistFilters {
  category?: string;
  brand?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  inStock?: boolean;
  sortBy?: 'newest' | 'oldest' | 'price-low' | 'price-high' | 'name';
}
