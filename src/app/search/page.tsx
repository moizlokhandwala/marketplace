"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { searchProducts, getFilterOptions } from "@/lib/search";
import { SearchFilters, SearchResult, FilterGroup } from "@/types/search";
import { formatCurrency } from "@/lib/utils";
import SearchBar from "@/components/search/SearchBar";
import WishlistButton from "@/components/wishlist/WishlistButton";

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [filters, setFilters] = useState<SearchFilters>({});
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  // Initialize filters from URL params
  useEffect(() => {
    const initialFilters: SearchFilters = {
      query: searchParams.get('q') || '',
      category: searchParams.get('category') || undefined,
      minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
      maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
      brands: searchParams.get('brands')?.split(',').filter(Boolean) || [],
      rating: searchParams.get('rating') ? Number(searchParams.get('rating')) : undefined,
      inStock: searchParams.get('inStock') === 'true',
      freeShipping: searchParams.get('freeShipping') === 'true',
      sortBy: (searchParams.get('sortBy') as any) || 'relevance',
      page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
      limit: 12,
    };
    
    setFilters(initialFilters);
    performSearch(initialFilters);
  }, [searchParams]);

  // Perform search
  const performSearch = (searchFilters: SearchFilters) => {
    setIsLoading(true);
    try {
      const result = searchProducts(searchFilters);
      setSearchResult(result);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Update URL with current filters
  const updateURL = (newFilters: SearchFilters) => {
    const params = new URLSearchParams();
    
    if (newFilters.query) params.set('q', newFilters.query);
    if (newFilters.category) params.set('category', newFilters.category);
    if (newFilters.minPrice) params.set('minPrice', newFilters.minPrice.toString());
    if (newFilters.maxPrice) params.set('maxPrice', newFilters.maxPrice.toString());
    if (newFilters.brands && newFilters.brands.length > 0) params.set('brands', newFilters.brands.join(','));
    if (newFilters.rating) params.set('rating', newFilters.rating.toString());
    if (newFilters.inStock) params.set('inStock', 'true');
    if (newFilters.freeShipping) params.set('freeShipping', 'true');
    if (newFilters.sortBy && newFilters.sortBy !== 'relevance') params.set('sortBy', newFilters.sortBy);
    if (newFilters.page && newFilters.page > 1) params.set('page', newFilters.page.toString());
    
    router.push(`/search?${params.toString()}`);
  };

  // Handle filter change
  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    const newFilters = { ...filters, [key]: value, page: 1 };
    setFilters(newFilters);
    updateURL(newFilters);
  };

  // Handle search from search bar
  const handleSearch = (query: string) => {
    const newFilters = { ...filters, query, page: 1 };
    setFilters(newFilters);
    updateURL(newFilters);
  };

  // Clear all filters
  const clearFilters = () => {
    const newFilters: SearchFilters = {
      query: filters.query,
      sortBy: 'relevance',
      page: 1,
      limit: 12,
    };
    setFilters(newFilters);
    updateURL(newFilters);
  };

  // Get filter options
  const filterOptions = getFilterOptions();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Searching products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Mobile Search Bar */}
        <div className="md:hidden mb-6">
          <SearchBar 
            placeholder="Search products..." 
            onSearch={handleSearch}
          />
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {filters.query ? `Search Results for "${filters.query}"` : 'All Products'}
              </h1>
              {searchResult && (
                <p className="text-gray-600">
                  {searchResult.totalCount} products found
                  {filters.category && ` in ${filters.category}`}
                </p>
              )}
            </div>
            
            {/* View Mode Toggle */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-yellow-100 text-yellow-600' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-yellow-100 text-yellow-600' : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>

          {/* Active Filters */}
          {(filters.category || filters.brands?.length || filters.rating || filters.inStock || filters.freeShipping) && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-gray-600">Filters:</span>
              
              {filters.category && (
                <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-800 text-sm px-3 py-1 rounded-full">
                  Category: {filters.category}
                  <button
                    onClick={() => handleFilterChange('category', undefined)}
                    className="ml-1 hover:text-yellow-900"
                  >
                    ×
                  </button>
                </span>
              )}
              
              {filters.brands?.map(brand => (
                <span key={brand} className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                  {brand}
                  <button
                    onClick={() => handleFilterChange('brands', filters.brands?.filter(b => b !== brand))}
                    className="ml-1 hover:text-blue-900"
                  >
                    ×
                  </button>
                </span>
              ))}
              
              {filters.rating && (
                <span className="inline-flex items-center gap-1 bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">
                  {filters.rating}+ stars
                  <button
                    onClick={() => handleFilterChange('rating', undefined)}
                    className="ml-1 hover:text-green-900"
                  >
                    ×
                  </button>
                </span>
              )}
              
              <button
                onClick={clearFilters}
                className="text-sm text-red-600 hover:text-red-700 font-medium"
              >
                Clear all
              </button>
            </div>
          )}
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block w-80 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
              <button
                onClick={() => setShowFilters(false)}
                className="lg:hidden text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            {/* Sort By */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-900 mb-2">Sort By</label>
              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
              >
                <option value="relevance">Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
                <option value="newest">Newest</option>
                <option value="bestselling">Best Selling</option>
              </select>
            </div>

            {/* Categories */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Categories</h3>
              <div className="space-y-2">
                {filterOptions.categories.map(category => (
                  <label key={category.id} className="flex items-center">
                    <input
                      type="radio"
                      name="category"
                      checked={filters.category === category.id}
                      onChange={() => handleFilterChange('category', category.id)}
                      className="rounded border-gray-300 text-yellow-600 focus:ring-yellow-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">{category.label}</span>
                    <span className="ml-auto text-xs text-gray-500">({category.count})</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Brands</h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {filterOptions.brands.map(brand => (
                  <label key={brand.id} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={filters.brands?.includes(brand.id) || false}
                      onChange={(e) => {
                        const currentBrands = filters.brands || [];
                        const newBrands = e.target.checked
                          ? [...currentBrands, brand.id]
                          : currentBrands.filter(b => b !== brand.id);
                        handleFilterChange('brands', newBrands);
                      }}
                      className="rounded border-gray-300 text-yellow-600 focus:ring-yellow-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">{brand.label}</span>
                    <span className="ml-auto text-xs text-gray-500">({brand.count})</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Customer Rating</h3>
              <div className="space-y-2">
                {[4, 3, 2, 1].map(rating => (
                  <label key={rating} className="flex items-center">
                    <input
                      type="radio"
                      name="rating"
                      checked={filters.rating === rating}
                      onChange={() => handleFilterChange('rating', rating)}
                      className="rounded border-gray-300 text-yellow-600 focus:ring-yellow-500"
                    />
                    <span className="ml-2 flex items-center">
                      <span className="text-yellow-400">{'★'.repeat(rating)}</span>
                      <span className="text-gray-300">{'★'.repeat(5 - rating)}</span>
                      <span className="ml-1 text-sm text-gray-700">& up</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Other Filters */}
            <div className="space-y-3">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.inStock || false}
                  onChange={(e) => handleFilterChange('inStock', e.target.checked)}
                  className="rounded border-gray-300 text-yellow-600 focus:ring-yellow-500"
                />
                <span className="ml-2 text-sm text-gray-700">In Stock Only</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.freeShipping || false}
                  onChange={(e) => handleFilterChange('freeShipping', e.target.checked)}
                  className="rounded border-gray-300 text-yellow-600 focus:ring-yellow-500"
                />
                <span className="ml-2 text-sm text-gray-700">Free Shipping</span>
              </label>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowFilters(true)}
              className="lg:hidden mb-4 flex items-center gap-2 bg-white border border-gray-300 px-4 py-2 rounded-lg"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filters
            </button>

            {/* Products Grid/List */}
            {searchResult && searchResult.products.length > 0 ? (
              <div className={viewMode === 'grid' 
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                : 'space-y-4'
              }>
                {searchResult.products.map(product => (
                  <div key={product.id} className={viewMode === 'grid' 
                    ? 'relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow'
                    : 'relative bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-4 hover:shadow-lg transition-shadow'
                  }>
                    <Link href={`/products/${product.id}`} className={viewMode === 'grid' ? 'block' : 'flex gap-4 flex-1'}>
                      <div className={viewMode === 'grid' 
                        ? 'aspect-square relative bg-gray-100'
                        : 'w-32 h-32 relative bg-gray-100 rounded-lg overflow-hidden'
                      }>
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover hover:scale-105 transition-transform"
                        />
                        {product.originalPrice && (
                          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                            Sale
                          </span>
                        )}
                        {!product.inStock && (
                          <span className="absolute top-2 right-2 bg-gray-500 text-white text-xs px-2 py-1 rounded-full">
                            Out of Stock
                          </span>
                        )}
                      </div>
                      
                      <div className={viewMode === 'grid' ? 'p-4' : 'flex-1'}>
                        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                        <p className="text-sm text-gray-600 mb-2 line-clamp-2">{product.description}</p>
                        
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex items-center">
                            <span className="text-yellow-400">{'★'.repeat(Math.floor(product.rating))}</span>
                            <span className="text-gray-300">{'★'.repeat(5 - Math.floor(product.rating))}</span>
                          </div>
                          <span className="text-sm text-gray-500">({product.reviewCount})</span>
                        </div>
                        
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-lg font-bold text-gray-900">{formatCurrency(product.price)}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-gray-500 line-through">{formatCurrency(product.originalPrice)}</span>
                          )}
                        </div>
                        
                        <p className="text-sm text-gray-500">by {product.seller.name}</p>
                        
                        {product.freeShipping && (
                          <span className="inline-block mt-2 text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                            Free Shipping
                          </span>
                        )}
                      </div>
                    </Link>
                    
                    {/* Wishlist Button */}
                    <div className={`absolute ${viewMode === 'grid' ? 'top-2 right-2' : 'top-4 right-4'}`}>
                      <WishlistButton 
                        productId={product.id} 
                        variant="icon" 
                        size="sm"
                        className="bg-white shadow-md"
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your search or filters</p>
                <button
                  onClick={clearFilters}
                  className="bg-yellow-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-yellow-600 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {searchResult && searchResult.totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleFilterChange('page', Math.max(1, filters.page! - 1))}
                    disabled={filters.page === 1}
                    className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Previous
                  </button>
                  
                  {Array.from({ length: searchResult.totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => handleFilterChange('page', page)}
                      className={`px-3 py-2 border rounded-lg ${
                        page === filters.page
                          ? 'bg-yellow-500 text-white border-yellow-500'
                          : 'border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => handleFilterChange('page', Math.min(searchResult.totalPages, filters.page! + 1))}
                    disabled={filters.page === searchResult.totalPages}
                    className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
