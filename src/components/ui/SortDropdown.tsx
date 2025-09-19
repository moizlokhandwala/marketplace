"use client";

import { useRouter, useSearchParams } from "next/navigation";

interface SortDropdownProps {
  category: string;
  currentSort: string;
}

export default function SortDropdown({ category, currentSort }: SortDropdownProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSortChange = (sortValue: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (sortValue && sortValue !== 'relevance') {
      params.set('sort', sortValue);
    } else {
      params.delete('sort');
    }
    router.push(`/categories/${category}?${params.toString()}`);
  };

  return (
    <select 
      className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-500"
      value={currentSort}
      onChange={(e) => handleSortChange(e.target.value)}
    >
      <option value="relevance">Relevance</option>
      <option value="price-low">Price: Low to High</option>
      <option value="price-high">Price: High to Low</option>
      <option value="newest">Newest First</option>
      <option value="rating">Customer Rating</option>
    </select>
  );
}
