export interface SearchFilters {
  query?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  brands?: string[];
  rating?: number;
  inStock?: boolean;
  freeShipping?: boolean;
  sortBy?: 'relevance' | 'price-low' | 'price-high' | 'rating' | 'newest' | 'bestselling';
  page?: number;
  limit?: number;
}

export interface SearchResult {
  products: Product[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
  filters: AppliedFilters;
  suggestions?: string[];
}

export interface AppliedFilters {
  query?: string;
  category?: string;
  priceRange?: {
    min: number;
    max: number;
  };
  brands: string[];
  rating?: number;
  inStock?: boolean;
  freeShipping?: boolean;
  sortBy: string;
}

export interface SearchSuggestion {
  id: string;
  text: string;
  type: 'product' | 'category' | 'brand' | 'query';
  count?: number;
  image?: string;
}

export interface FilterOption {
  id: string;
  label: string;
  count: number;
  selected?: boolean;
}

export interface FilterGroup {
  id: string;
  label: string;
  type: 'checkbox' | 'radio' | 'range' | 'rating';
  options?: FilterOption[];
  min?: number;
  max?: number;
  value?: any;
  expanded?: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  category: string;
  brand: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  freeShipping: boolean;
  tags: string[];
  seller: {
    id: string;
    name: string;
    rating: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface SearchHistory {
  id: string;
  query: string;
  timestamp: Date;
  resultCount: number;
}

export interface PopularSearch {
  query: string;
  count: number;
  trending?: boolean;
}
