"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { getSearchSuggestions, popularSearches } from "@/lib/search";
import { SearchSuggestion } from "@/types/search";

interface SearchBarProps {
  placeholder?: string;
  showSuggestions?: boolean;
  onSearch?: (query: string) => void;
  className?: string;
}

export default function SearchBar({ 
  placeholder = "Search for products...", 
  showSuggestions = true,
  onSearch,
  className = ""
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);
  
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Handle search suggestions
  useEffect(() => {
    if (!showSuggestions) return;
    
    const timeoutId = setTimeout(() => {
      if (query.length >= 2) {
        setIsLoading(true);
        const searchSuggestions = getSearchSuggestions(query);
        setSuggestions(searchSuggestions);
        setShowDropdown(true);
        setIsLoading(false);
      } else if (query.length === 0) {
        // Show popular searches when input is empty and focused
        const popularSuggestions = popularSearches.slice(0, 6).map(search => ({
          id: `popular-${search.query}`,
          text: search.query,
          type: 'query' as const,
          count: search.count,
        }));
        setSuggestions(popularSuggestions);
        setShowDropdown(true);
      } else {
        setShowDropdown(false);
      }
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query, showSuggestions]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
        setSelectedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showDropdown || suggestions.length === 0) {
      if (e.key === 'Enter') {
        handleSearch();
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSuggestionClick(suggestions[selectedIndex]);
        } else {
          handleSearch();
        }
        break;
      case 'Escape':
        setShowDropdown(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  // Handle search submission
  const handleSearch = () => {
    if (!query.trim()) return;
    
    setShowDropdown(false);
    setSelectedIndex(-1);
    
    if (onSearch) {
      onSearch(query.trim());
    } else {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setQuery(suggestion.text);
    setShowDropdown(false);
    setSelectedIndex(-1);
    
    if (onSearch) {
      onSearch(suggestion.text);
    } else {
      if (suggestion.type === 'product') {
        router.push(`/products/${suggestion.id.replace('product-', '')}`);
      } else if (suggestion.type === 'category') {
        router.push(`/categories/${suggestion.text.toLowerCase()}`);
      } else if (suggestion.type === 'brand') {
        router.push(`/search?brand=${encodeURIComponent(suggestion.text)}`);
      } else {
        router.push(`/search?q=${encodeURIComponent(suggestion.text)}`);
      }
    }
  };

  // Handle input focus
  const handleFocus = () => {
    if (showSuggestions && (query.length >= 2 || query.length === 0)) {
      setShowDropdown(true);
    }
  };

  // Get suggestion icon
  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case 'product':
        return '🔍';
      case 'category':
        return '📂';
      case 'brand':
        return '🏷️';
      case 'query':
        return '🔥';
      default:
        return '🔍';
    }
  };

  return (
    <div ref={searchRef} className={`relative ${className}`}>
      {/* Search Input */}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          placeholder={placeholder}
          className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all bg-white shadow-sm"
        />
        
        {/* Search Icon */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Loading Spinner */}
        {isLoading && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-500"></div>
          </div>
        )}

        {/* Clear Button */}
        {query && !isLoading && (
          <button
            onClick={() => {
              setQuery("");
              setShowDropdown(false);
              inputRef.current?.focus();
            }}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {showDropdown && showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-96 overflow-y-auto">
          {/* Header */}
          {query.length === 0 && (
            <div className="px-4 py-2 border-b border-gray-100">
              <p className="text-sm font-medium text-gray-900">Popular Searches</p>
            </div>
          )}
          
          {/* Suggestions */}
          <div className="py-2">
            {suggestions.map((suggestion, index) => (
              <button
                key={suggestion.id}
                onClick={() => handleSuggestionClick(suggestion)}
                className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center gap-3 ${
                  selectedIndex === index ? 'bg-yellow-50 border-r-2 border-yellow-500' : ''
                }`}
              >
                {/* Icon or Image */}
                {suggestion.image ? (
                  <div className="w-8 h-8 relative rounded overflow-hidden bg-gray-100">
                    <Image
                      src={suggestion.image}
                      alt={suggestion.text}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <span className="text-lg">{getSuggestionIcon(suggestion.type)}</span>
                )}
                
                {/* Text */}
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{suggestion.text}</p>
                  {suggestion.count && (
                    <p className="text-xs text-gray-500">
                      {suggestion.count} {suggestion.type === 'query' ? 'searches' : 'products'}
                    </p>
                  )}
                </div>
                
                {/* Type Badge */}
                <span className="text-xs text-gray-400 capitalize">
                  {suggestion.type}
                </span>
              </button>
            ))}
          </div>
          
          {/* Footer */}
          {query.length >= 2 && (
            <div className="px-4 py-2 border-t border-gray-100">
              <button
                onClick={handleSearch}
                className="text-sm text-yellow-600 hover:text-yellow-700 font-medium flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search for "{query}"
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
