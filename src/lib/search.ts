import { SearchFilters, SearchResult, SearchSuggestion, Product, PopularSearch } from '@/types/search';

// Enhanced mock products for search
export const searchableProducts: Product[] = [
  {
    id: 'prod-1',
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life',
    price: 199.99,
    originalPrice: 249.99,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop'
    ],
    category: 'electronics',
    brand: 'SoundTech',
    rating: 4.5,
    reviewCount: 128,
    inStock: true,
    freeShipping: true,
    tags: ['wireless', 'bluetooth', 'noise-cancelling', 'premium'],
    seller: { id: 'seller-1', name: 'TechStore UAE', rating: 4.8 },
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: 'prod-2',
    name: 'Smart Watch Series 5',
    description: 'Advanced fitness tracking smartwatch with heart rate monitor',
    price: 299.99,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=500&fit=crop'
    ],
    category: 'electronics',
    brand: 'WatchTech',
    rating: 4.3,
    reviewCount: 89,
    inStock: true,
    freeShipping: true,
    tags: ['smartwatch', 'fitness', 'health', 'waterproof'],
    seller: { id: 'seller-1', name: 'TechStore UAE', rating: 4.8 },
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    id: 'prod-3',
    name: 'Premium Coffee Maker',
    description: 'Professional-grade coffee maker with built-in grinder',
    price: 149.99,
    originalPrice: 199.99,
    images: [
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&h=500&fit=crop'
    ],
    category: 'home',
    brand: 'BrewMaster',
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    freeShipping: false,
    tags: ['coffee', 'kitchen', 'appliance', 'premium'],
    seller: { id: 'seller-2', name: 'Home Essentials', rating: 4.6 },
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
  {
    id: 'prod-4',
    name: 'Wireless Gaming Mouse',
    description: 'High-precision gaming mouse with RGB lighting',
    price: 79.99,
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&h=500&fit=crop'
    ],
    category: 'electronics',
    brand: 'GameTech',
    rating: 4.4,
    reviewCount: 73,
    inStock: true,
    freeShipping: true,
    tags: ['gaming', 'mouse', 'wireless', 'rgb'],
    seller: { id: 'seller-1', name: 'TechStore UAE', rating: 4.8 },
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
  },
  {
    id: 'prod-5',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable organic cotton t-shirt in multiple colors',
    price: 29.99,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f37f4ec2?w=500&h=500&fit=crop'
    ],
    category: 'fashion',
    brand: 'EcoWear',
    rating: 4.2,
    reviewCount: 45,
    inStock: true,
    freeShipping: false,
    tags: ['organic', 'cotton', 'sustainable', 'casual'],
    seller: { id: 'seller-3', name: 'Fashion Hub', rating: 4.5 },
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08'),
  },
  {
    id: 'prod-6',
    name: 'Yoga Mat Premium',
    description: 'Non-slip yoga mat with alignment guides',
    price: 49.99,
    originalPrice: 69.99,
    images: [
      'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop'
    ],
    category: 'sports',
    brand: 'FitLife',
    rating: 4.6,
    reviewCount: 92,
    inStock: false,
    freeShipping: true,
    tags: ['yoga', 'fitness', 'non-slip', 'premium'],
    seller: { id: 'seller-4', name: 'Sports World', rating: 4.7 },
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-03'),
  },
  {
    id: 'prod-7',
    name: 'Leather Wallet',
    description: 'Genuine leather wallet with RFID protection',
    price: 89.99,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&h=500&fit=crop'
    ],
    category: 'fashion',
    brand: 'LeatherCraft',
    rating: 4.8,
    reviewCount: 67,
    inStock: true,
    freeShipping: false,
    tags: ['leather', 'wallet', 'rfid', 'premium'],
    seller: { id: 'seller-3', name: 'Fashion Hub', rating: 4.5 },
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-14'),
  },
  {
    id: 'prod-8',
    name: 'Bluetooth Speaker',
    description: 'Portable waterproof Bluetooth speaker with 360° sound',
    price: 129.99,
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500&h=500&fit=crop'
    ],
    category: 'electronics',
    brand: 'SoundTech',
    rating: 4.4,
    reviewCount: 134,
    inStock: true,
    freeShipping: true,
    tags: ['bluetooth', 'speaker', 'waterproof', 'portable'],
    seller: { id: 'seller-1', name: 'TechStore UAE', rating: 4.8 },
    createdAt: new Date('2024-01-11'),
    updatedAt: new Date('2024-01-11'),
  }
];

// Popular searches
export const popularSearches: PopularSearch[] = [
  { query: 'wireless headphones', count: 1250, trending: true },
  { query: 'smart watch', count: 980, trending: true },
  { query: 'coffee maker', count: 756 },
  { query: 'gaming mouse', count: 634 },
  { query: 'yoga mat', count: 523 },
  { query: 'bluetooth speaker', count: 445 },
  { query: 'leather wallet', count: 389 },
  { query: 'organic cotton', count: 267 },
];

// Search function
export const searchProducts = (filters: SearchFilters): SearchResult => {
  let filteredProducts = [...searchableProducts];
  
  // Text search
  if (filters.query) {
    const query = filters.query.toLowerCase();
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query) ||
      product.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }
  
  // Category filter
  if (filters.category) {
    filteredProducts = filteredProducts.filter(product =>
      product.category === filters.category
    );
  }
  
  // Price range filter
  if (filters.minPrice !== undefined) {
    filteredProducts = filteredProducts.filter(product =>
      product.price >= filters.minPrice!
    );
  }
  
  if (filters.maxPrice !== undefined) {
    filteredProducts = filteredProducts.filter(product =>
      product.price <= filters.maxPrice!
    );
  }
  
  // Brand filter
  if (filters.brands && filters.brands.length > 0) {
    filteredProducts = filteredProducts.filter(product =>
      filters.brands!.includes(product.brand)
    );
  }
  
  // Rating filter
  if (filters.rating) {
    filteredProducts = filteredProducts.filter(product =>
      product.rating >= filters.rating!
    );
  }
  
  // Stock filter
  if (filters.inStock) {
    filteredProducts = filteredProducts.filter(product => product.inStock);
  }
  
  // Free shipping filter
  if (filters.freeShipping) {
    filteredProducts = filteredProducts.filter(product => product.freeShipping);
  }
  
  // Sorting
  const sortBy = filters.sortBy || 'relevance';
  switch (sortBy) {
    case 'price-low':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      filteredProducts.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
      break;
    case 'bestselling':
      filteredProducts.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    default: // relevance
      if (filters.query) {
        // Simple relevance scoring based on query match
        filteredProducts.sort((a, b) => {
          const aScore = getRelevanceScore(a, filters.query!);
          const bScore = getRelevanceScore(b, filters.query!);
          return bScore - aScore;
        });
      }
      break;
  }
  
  // Pagination
  const page = filters.page || 1;
  const limit = filters.limit || 12;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
  
  return {
    products: paginatedProducts,
    totalCount: filteredProducts.length,
    totalPages: Math.ceil(filteredProducts.length / limit),
    currentPage: page,
    filters: {
      query: filters.query,
      category: filters.category,
      priceRange: filters.minPrice !== undefined || filters.maxPrice !== undefined ? {
        min: filters.minPrice || 0,
        max: filters.maxPrice || 1000
      } : undefined,
      brands: filters.brands || [],
      rating: filters.rating,
      inStock: filters.inStock,
      freeShipping: filters.freeShipping,
      sortBy: sortBy,
    },
  };
};

// Get search suggestions
export const getSearchSuggestions = (query: string): SearchSuggestion[] => {
  if (!query || query.length < 2) return [];
  
  const suggestions: SearchSuggestion[] = [];
  const lowerQuery = query.toLowerCase();
  
  // Product suggestions
  searchableProducts.forEach(product => {
    if (product.name.toLowerCase().includes(lowerQuery)) {
      suggestions.push({
        id: `product-${product.id}`,
        text: product.name,
        type: 'product',
        image: product.images[0],
      });
    }
  });
  
  // Brand suggestions
  const brands = Array.from(new Set(searchableProducts.map(p => p.brand)));
  brands.forEach(brand => {
    if (brand.toLowerCase().includes(lowerQuery)) {
      const count = searchableProducts.filter(p => p.brand === brand).length;
      suggestions.push({
        id: `brand-${brand}`,
        text: brand,
        type: 'brand',
        count,
      });
    }
  });
  
  // Category suggestions
  const categories = Array.from(new Set(searchableProducts.map(p => p.category)));
  categories.forEach(category => {
    if (category.toLowerCase().includes(lowerQuery)) {
      const count = searchableProducts.filter(p => p.category === category).length;
      suggestions.push({
        id: `category-${category}`,
        text: category.charAt(0).toUpperCase() + category.slice(1),
        type: 'category',
        count,
      });
    }
  });
  
  // Popular search suggestions
  popularSearches.forEach(search => {
    if (search.query.toLowerCase().includes(lowerQuery)) {
      suggestions.push({
        id: `query-${search.query}`,
        text: search.query,
        type: 'query',
        count: search.count,
      });
    }
  });
  
  return suggestions.slice(0, 8); // Limit to 8 suggestions
};

// Calculate relevance score for search results
const getRelevanceScore = (product: Product, query: string): number => {
  const lowerQuery = query.toLowerCase();
  let score = 0;
  
  // Exact name match gets highest score
  if (product.name.toLowerCase() === lowerQuery) score += 100;
  
  // Name contains query
  if (product.name.toLowerCase().includes(lowerQuery)) score += 50;
  
  // Brand match
  if (product.brand.toLowerCase().includes(lowerQuery)) score += 30;
  
  // Description match
  if (product.description.toLowerCase().includes(lowerQuery)) score += 20;
  
  // Tag match
  product.tags.forEach(tag => {
    if (tag.toLowerCase().includes(lowerQuery)) score += 15;
  });
  
  // Boost score based on rating and review count
  score += product.rating * 2;
  score += Math.min(product.reviewCount / 10, 10);
  
  return score;
};

// Get available filter options
export const getFilterOptions = (products: Product[] = searchableProducts) => {
  const brands = Array.from(new Set(products.map(p => p.brand)))
    .map(brand => ({
      id: brand,
      label: brand,
      count: products.filter(p => p.brand === brand).length,
    }))
    .sort((a, b) => b.count - a.count);
  
  const categories = Array.from(new Set(products.map(p => p.category)))
    .map(category => ({
      id: category,
      label: category.charAt(0).toUpperCase() + category.slice(1),
      count: products.filter(p => p.category === category).length,
    }))
    .sort((a, b) => b.count - a.count);
  
  const priceRange = {
    min: Math.min(...products.map(p => p.price)),
    max: Math.max(...products.map(p => p.price)),
  };
  
  return {
    brands,
    categories,
    priceRange,
    inStockCount: products.filter(p => p.inStock).length,
    freeShippingCount: products.filter(p => p.freeShipping).length,
  };
};
