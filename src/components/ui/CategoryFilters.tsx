"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

interface CategoryFiltersProps {
  category: string;
  currentFilters: {
    priceMin?: number;
    priceMax?: number;
    rating?: number;
    sort?: string;
  };
}

export default function CategoryFilters({ category, currentFilters }: CategoryFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [priceRange, setPriceRange] = useState({
    min: currentFilters.priceMin || 0,
    max: currentFilters.priceMax || 1000
  });

  const updateFilters = (newFilters: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());
    
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value && value !== '0' && value !== '') {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    
    router.push(`/categories/${category}?${params.toString()}`);
  };

  const clearAllFilters = () => {
    router.push(`/categories/${category}`);
  };

  const brands = [
    "Apple", "Samsung", "Nike", "Adidas", "Sony", "LG", "Canon", "HP", "Dell", "Lenovo"
  ];

  const sellers = [
    "Bait Al Alwan Gifts", "Glama Vista LLC", "Caremate Concepts", "Shoes Fashion", "Tech World"
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-900">Filters</h2>
        <button 
          onClick={clearAllFilters}
          className="text-sm text-yellow-600 hover:text-yellow-700 font-medium"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-8">
        {/* Price Range */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Price Range</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                value={priceRange.min}
                onChange={(e) => setPriceRange(prev => ({ ...prev, min: parseInt(e.target.value) || 0 }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
              <span className="text-gray-500">-</span>
              <input
                type="number"
                placeholder="Max"
                value={priceRange.max}
                onChange={(e) => setPriceRange(prev => ({ ...prev, max: parseInt(e.target.value) || 1000 }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>
            <button
              onClick={() => updateFilters({
                priceMin: priceRange.min.toString(),
                priceMax: priceRange.max.toString()
              })}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-4 rounded-lg text-sm font-medium transition-colors"
            >
              Apply Price Filter
            </button>
            
            {/* Quick Price Ranges */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-700">Quick Select:</p>
              {[
                { label: "Under $50", min: 0, max: 50 },
                { label: "$50 - $100", min: 50, max: 100 },
                { label: "$100 - $200", min: 100, max: 200 },
                { label: "$200 - $500", min: 200, max: 500 },
                { label: "Over $500", min: 500, max: 10000 }
              ].map((range) => (
                <button
                  key={range.label}
                  onClick={() => updateFilters({
                    priceMin: range.min.toString(),
                    priceMax: range.max.toString()
                  })}
                  className="block w-full text-left text-sm text-gray-600 hover:text-yellow-600 py-1 transition-colors"
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Customer Rating */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Customer Rating</h3>
          <div className="space-y-2">
            {[4, 3, 2, 1].map((rating) => (
              <button
                key={rating}
                onClick={() => updateFilters({ rating: rating.toString() })}
                className="flex items-center gap-2 w-full text-left py-2 hover:bg-gray-50 rounded-lg px-2 transition-colors"
              >
                <div className="flex text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-sm">
                      {i < rating ? "★" : "☆"}
                    </span>
                  ))}
                </div>
                <span className="text-sm text-gray-600">& Up</span>
              </button>
            ))}
          </div>
        </div>

        {/* Brands */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Brands</h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {brands.map((brand) => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer py-1">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-yellow-500 focus:ring-yellow-500"
                />
                <span className="text-sm text-gray-700">{brand}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Sellers */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Sellers</h3>
          <div className="space-y-2">
            {sellers.map((seller) => (
              <label key={seller} className="flex items-center gap-2 cursor-pointer py-1">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-yellow-500 focus:ring-yellow-500"
                />
                <span className="text-sm text-gray-700">{seller}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Availability */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Availability</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer py-1">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-yellow-500 focus:ring-yellow-500"
                defaultChecked
              />
              <span className="text-sm text-gray-700">In Stock</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer py-1">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-yellow-500 focus:ring-yellow-500"
              />
              <span className="text-sm text-gray-700">On Sale</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer py-1">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-yellow-500 focus:ring-yellow-500"
              />
              <span className="text-sm text-gray-700">Free Shipping</span>
            </label>
          </div>
        </div>

        {/* Delivery Options */}
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Delivery</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer py-1">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-yellow-500 focus:ring-yellow-500"
              />
              <span className="text-sm text-gray-700">Same Day Delivery</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer py-1">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-yellow-500 focus:ring-yellow-500"
              />
              <span className="text-sm text-gray-700">Next Day Delivery</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer py-1">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-yellow-500 focus:ring-yellow-500"
              />
              <span className="text-sm text-gray-700">Express Delivery</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
