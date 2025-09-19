import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { mockCategories } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "All Categories | Go Shop Marketplace",
  description: "Browse all product categories in our marketplace",
};

export default function CategoriesPage() {
  const allCategories = [
    { name: "Men's Fashion", icon: "👔", image: "https://picsum.photos/300/200?random=21", count: "2.5k+", trending: true },
    { name: "Women's Fashion", icon: "👗", image: "https://picsum.photos/300/200?random=22", count: "3.2k+", trending: true },
    { name: "Kids, Baby & Maternity", icon: "🍼", image: "https://picsum.photos/300/200?random=23", count: "1.8k+", trending: false },
    { name: "Healthcare", icon: "🏥", image: "https://picsum.photos/300/200?random=24", count: "950+", trending: false },
    { name: "Beauty & Care", icon: "💄", image: "https://picsum.photos/300/200?random=25", count: "2.1k+", trending: true },
    { name: "Pet Supplies", icon: "🐕", image: "https://picsum.photos/300/200?random=26", count: "680+", trending: false },
    { name: "Home & Furniture", icon: "🏠", image: "https://picsum.photos/300/200?random=27", count: "1.5k+", trending: false },
    { name: "Sports & Outdoor", icon: "⚽", image: "https://picsum.photos/300/200?random=28", count: "1.2k+", trending: true },
    { name: "Jewelry & Watches", icon: "💎", image: "https://picsum.photos/300/200?random=29", count: "890+", trending: false },
    { name: "Travel & Luggage", icon: "🧳", image: "https://picsum.photos/300/200?random=30", count: "750+", trending: false },
    { name: "Electronics", icon: "📱", image: "https://picsum.photos/300/200?random=31", count: "3.8k+", trending: true },
    { name: "Books & Media", icon: "📚", image: "https://picsum.photos/300/200?random=32", count: "1.1k+", trending: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-yellow-600 transition-colors">Home</Link>
            <span>›</span>
            <span className="text-gray-800">Categories</span>
          </nav>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover amazing products across all categories. From fashion to electronics, 
              we have everything you need from trusted sellers across the UAE.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Trending Categories */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-2">
            🔥 Trending Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allCategories.filter(cat => cat.trending).map((category, index) => (
              <Link 
                key={index} 
                href={`/categories/${category.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`} 
                className="group"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group-hover:border-yellow-200 relative">
                  <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium z-10">
                    🔥 Hot
                  </div>
                  <div className="relative h-48">
                    <Image 
                      src={category.image} 
                      alt={category.name} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="text-2xl mb-1">{category.icon}</div>
                      <h3 className="font-bold text-lg">{category.name}</h3>
                      <p className="text-sm opacity-90">{category.count} products</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* All Categories */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">All Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allCategories.map((category, index) => (
              <Link 
                key={index} 
                href={`/categories/${category.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`} 
                className="group"
              >
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100 group-hover:border-yellow-200">
                  <div className="relative h-40">
                    <Image 
                      src={category.image} 
                      alt={category.name} 
                      fill 
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    {category.trending && (
                      <div className="absolute top-3 right-3 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                        🔥 Trending
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl">{category.icon}</span>
                      <h3 className="font-semibold text-gray-900 group-hover:text-yellow-600 transition-colors">
                        {category.name}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600">{category.count} products available</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-3xl p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Can't find what you're looking for?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Use our search feature to find specific products, or browse our featured products 
            for handpicked recommendations from our team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/"
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-8 py-3 rounded-xl font-semibold transition-colors"
            >
              Browse Featured Products
            </Link>
            <Link 
              href="/search"
              className="border-2 border-yellow-400 text-yellow-700 hover:bg-yellow-50 px-8 py-3 rounded-xl font-semibold transition-colors"
            >
              Advanced Search
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
