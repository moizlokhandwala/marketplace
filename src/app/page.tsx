import Image from "next/image";
import Link from "next/link";
import { mockProducts, mockCategories } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import SlidingBanner from "@/components/ui/SlidingBanner";

export default function Home() {
  const featuredProducts = mockProducts.slice(0, 4);
  const topCategories = mockCategories.slice(0, 10);
  const popularStores = [
    { id: 1, name: "Bait Al Alwan Gifts Tr", location: "Sharjah Central Al Majaz, Sharjah", rating: 4.2, items: 125, image: "https://picsum.photos/300/150?random=1", logo: "https://picsum.photos/50/50?random=11", verified: true, trending: true },
    { id: 2, name: "Glama Vista LLC FZ", location: "Al Qusais, Sharjah", rating: 4.8, items: 89, image: "https://picsum.photos/300/150?random=2", logo: "https://picsum.photos/50/50?random=12", verified: true, trending: false },
    { id: 3, name: "Caremate Concepts", location: "BUILDING NUMBER 247, MUWAILAH, SHARJAH", rating: 4.5, items: 67, image: "https://picsum.photos/300/150?random=3", logo: "https://picsum.photos/50/50?random=13", verified: false, trending: true },
    { id: 4, name: "Shoes Fashion", location: "Sharjah", rating: 4.0, items: 203, image: "https://picsum.photos/300/150?random=4", logo: "https://picsum.photos/50/50?random=14", verified: true, trending: false }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="bg-brand-neutral border-b border-yellow-100 py-3">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-yellow-600">📍</span>
                <select className="bg-white/50 text-gray-700 text-sm px-3 py-1 rounded-lg border border-yellow-200 focus:outline-none focus:border-yellow-400">
                  <option>Select any Emirate: 6 6th St. - Al Majaz 2 - Area 1 - Sharjah - United A...</option>
                </select>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-gray-600">
                <span className="text-red-500 text-lg">🇦🇪</span>
                <span>English</span>
              </div>
              <Link href="/dashboard" className="text-gray-600 hover:text-yellow-600 font-medium transition-colors">
                Become a Seller
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Header/Navigation */}
      <header className="bg-white shadow-sm border-b border-yellow-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-14 h-14 bg-brand-gradient rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-white text-2xl">🛍️</div>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">go shop</h1>
                <p className="text-sm text-gray-500">Your happy marketplace</p>
              </div>
            </Link>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8 hidden md:block">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products, stores, categories..."
                  className="w-full px-4 py-3 pl-12 pr-4 rounded-xl border-2 border-yellow-200 focus:border-yellow-400 focus:outline-none bg-white/80 backdrop-blur-sm transition-all"
                />
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 text-yellow-600 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Main Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-gray-600 hover:text-yellow-600 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-brand-neutral">Home</Link>
              <Link href="/categories" className="text-gray-600 hover:text-yellow-600 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-brand-neutral">Categories</Link>
              <Link href="/favourite" className="text-gray-600 hover:text-yellow-600 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-brand-neutral">Favourite</Link>
              <Link href="/stores" className="text-gray-600 hover:text-yellow-600 font-medium transition-colors px-3 py-2 rounded-lg hover:bg-brand-neutral">Stores</Link>
            </nav>

            {/* Right Side Icons */}
            <div className="flex items-center gap-3">
              <button className="md:hidden text-gray-500 hover:text-yellow-600 p-2 rounded-lg hover:bg-brand-neutral transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="text-gray-500 hover:text-yellow-600 relative p-2 rounded-lg hover:bg-brand-neutral transition-all group">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">3</span>
              </button>
              <button className="text-gray-500 hover:text-yellow-600 relative p-2 rounded-lg hover:bg-brand-neutral transition-all group">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.293 2.293c-.39.39-.39 1.024 0 1.414L6 17h11M7 13v4a2 2 0 002 2h6a2 2 0 002-2v-4" />
                </svg>
                <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">2</span>
              </button>
              <button className="bg-brand-gradient text-white px-6 py-2.5 rounded-xl font-medium hover:shadow-lg transition-all transform hover:scale-105 hover:shadow-yellow-200">
                Sign In
              </button>
              <button className="text-gray-500 hover:text-yellow-600 md:hidden p-2 rounded-lg hover:bg-brand-neutral transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4">
        <div className="lg:flex lg:gap-6">
          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Banner Slider */}
            <SlidingBanner />

            {/* Category Grid */}
            <section className="py-16 -mx-4 bg-brand-neutral mt-8">
              <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">Shop by Category</h2>
                  <p className="text-gray-600">Discover amazing products across all categories</p>
                </div>
              <div className="grid grid-cols-2 md:grid-cols-5 lg:grid-cols-10 gap-6">
                {[
                  { name: "Men's Fashion", icon: "👔", image: "https://picsum.photos/150/150?random=21", count: "2.5k+", trending: true },
                  { name: "Women's Fashion", icon: "👗", image: "https://picsum.photos/150/150?random=22", count: "3.2k+", trending: true },
                  { name: "Kids, Baby & Maternity", icon: "🍼", image: "https://picsum.photos/150/150?random=23", count: "1.8k+", trending: false },
                  { name: "Healthcare", icon: "🏥", image: "https://picsum.photos/150/150?random=24", count: "950+", trending: false },
                  { name: "Beauty & Care", icon: "💄", image: "https://picsum.photos/150/150?random=25", count: "2.1k+", trending: true },
                  { name: "Pet Supplies", icon: "🐕", image: "https://picsum.photos/150/150?random=26", count: "680+", trending: false },
                  { name: "Home & Furniture", icon: "🏠", image: "https://picsum.photos/150/150?random=27", count: "1.5k+", trending: false },
                  { name: "Sports & Outdoor", icon: "⚽", image: "https://picsum.photos/150/150?random=28", count: "1.2k+", trending: true },
                  { name: "Jewelry & Watches", icon: "💎", image: "https://picsum.photos/150/150?random=29", count: "890+", trending: false },
                  { name: "Travel & Luggage", icon: "🧳", image: "https://picsum.photos/150/150?random=30", count: "750+", trending: false }
                ].map((category, index) => (
                  <Link key={index} href={`/categories/${category.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`} className="group">
                    <div className="text-center">
                      <div className="relative mb-3 rounded-2xl overflow-hidden aspect-square bg-white shadow-sm group-hover:shadow-lg transition-all border border-yellow-100 group-hover:border-yellow-200">
                        <Image 
                          src={category.image} 
                          alt={category.name} 
                          fill 
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        {category.trending && (
                          <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                            🔥 Hot
                          </div>
                        )}
                        <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm text-xs font-medium text-gray-700 px-2 py-1 rounded-full">
                          {category.count}
                        </div>
                      </div>
                      <h3 className="text-sm font-semibold text-gray-800 leading-tight">{category.name}</h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Featured Products */}
          <section className="py-16 -mx-4 bg-white">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">Featured Products</h2>
                  <p className="text-gray-600">Handpicked products just for you</p>
                </div>
                <Link href="/products" className="text-yellow-600 hover:text-yellow-700 font-semibold bg-yellow-50 px-4 py-2 rounded-lg hover:bg-yellow-100 transition-colors">View All</Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {featuredProducts.map((product) => (
                  <Link key={product.id} href={`/products/${product.id}`} className="group">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group-hover:border-yellow-200">
                      <div className="relative aspect-square">
                        <Image 
                          src={product.images[0]} 
                          alt={product.title} 
                          fill 
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-3 right-3 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                          🔥 Featured
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="mb-2">
                          <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2 py-1 rounded-full capitalize">
                            {product.category}
                          </span>
                        </div>
                        <h3 className="font-bold text-gray-800 text-lg mb-2 line-clamp-2 group-hover:text-yellow-600 transition-colors">{product.title}</h3>
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex flex-col">
                            <span className="text-2xl font-bold text-gray-900">{formatCurrency(product.price)}</span>
                            <span className="text-sm text-gray-500 line-through">{formatCurrency(product.price * 1.2)}</span>
                          </div>
                          <button className="bg-yellow-50 hover:bg-yellow-100 text-yellow-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors group-hover:bg-yellow-500 group-hover:text-white">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Popular Stores */}
          <section className="py-16 -mx-4 bg-white">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between mb-12">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">Popular Stores</h2>
                  <p className="text-gray-600">Discover trusted sellers in your area</p>
                </div>
                <Link href="/stores" className="text-yellow-600 hover:text-yellow-700 font-semibold bg-yellow-50 px-4 py-2 rounded-lg hover:bg-yellow-100 transition-colors">See All</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {popularStores.map((store) => (
                  <Link key={store.id} href={`/stores/${store.id}`} className="group">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-yellow-100 group-hover:border-yellow-200 relative">
                      <div className="relative h-40">
                        <Image 
                          src={store.image} 
                          alt={store.name} 
                          fill 
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                        {store.trending && (
                          <div className="absolute top-3 left-3 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                            🔥 Trending
                          </div>
                        )}
                        {store.verified && (
                          <div className="absolute top-3 right-3 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                            ✓ Verified
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 border-yellow-200 shadow-sm">
                            <Image 
                              src={store.logo} 
                              alt={`${store.name} logo`} 
                              width={48} 
                              height={48} 
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-gray-800 text-base truncate mb-1">{store.name}</h3>
                            <p className="text-sm text-gray-500 truncate">{store.location}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-sm mb-3">
                          <div className="flex items-center gap-2 bg-yellow-50 px-3 py-1 rounded-full">
                            <span className="text-yellow-500">⭐</span>
                            <span className="font-medium text-gray-700">{store.rating}</span>
                          </div>
                          <span className="text-gray-500 font-medium">{store.items} items</span>
                        </div>
                        <div className="flex gap-2">
                          <button className="flex-1 bg-yellow-50 hover:bg-yellow-100 text-yellow-700 py-2 px-3 rounded-lg text-sm font-medium transition-colors">
                            🛍️ Shop Now
                          </button>
                          <button className="bg-gray-100 hover:bg-gray-200 text-gray-600 p-2 rounded-lg transition-colors">
                            ❤️
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* Sidebar */}
        <aside className="w-80 bg-brand-neutral p-6 hidden lg:block flex-shrink-0">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-yellow-100 mb-6">
            <h3 className="font-bold text-gray-800 mb-6 text-lg flex items-center gap-2">
              🎆 Recommended Stores
            </h3>
            <div className="space-y-4">
              {popularStores.slice(0, 3).map((store) => (
                <Link key={`sidebar-${store.id}`} href={`/stores/${store.id}`} className="block">
                  <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-yellow-50 transition-colors border border-transparent hover:border-yellow-200 relative">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-yellow-100 relative">
                      <Image 
                        src={store.logo} 
                        alt={`${store.name} logo`} 
                        width={48} 
                        height={48} 
                        className="object-cover"
                      />
                      {store.verified && (
                        <div className="absolute -bottom-1 -right-1 bg-green-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs">
                          ✓
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-800 truncate">{store.name}</h4>
                      <p className="text-xs text-gray-500 truncate">{store.location}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="flex items-center gap-1 bg-yellow-50 px-2 py-0.5 rounded-full">
                          <span className="text-yellow-400 text-xs">⭐</span>
                          <span className="text-xs text-gray-600 font-medium">{store.rating}</span>
                        </div>
                        <span className="text-xs text-gray-400">{store.items} items</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          
          {/* Quick Stats Widget */}
          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-6 shadow-sm border border-yellow-200">
            <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              📊 Quick Stats
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Active Stores</span>
                <span className="font-bold text-yellow-700">1,250+</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Products</span>
                <span className="font-bold text-yellow-700">25,000+</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Happy Customers</span>
                <span className="font-bold text-yellow-700">50,000+</span>
              </div>
            </div>
          </div>
        </aside>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-brand-gradient rounded-lg flex items-center justify-center">
                  <div className="text-white text-xl">🛍️</div>
                </div>
                <div>
                  <h3 className="text-xl font-bold">go shop</h3>
                  <p className="text-sm text-gray-400">Your happy marketplace</p>
                </div>
              </div>
              <p className="text-gray-400 mb-4">
                Subscribe to our news letter to get latest updates!
              </p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your Email Address" 
                  className="flex-1 px-3 py-2 bg-gray-700 text-white rounded-lg text-sm"
                />
                <button className="bg-brand-gradient px-4 py-2 rounded-lg text-sm font-medium">
                  Subscribe
                </button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Become a Store Owner</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link href="/seller/register" className="hover:text-yellow-400">Become a Delivery Man</Link></li>
                <li><Link href="/help" className="hover:text-yellow-400">Help & Support</Link></li>
                <li><Link href="/privacy" className="hover:text-yellow-400">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-yellow-400">Terms & Conditions</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Send us Mail</h4>
              <p className="text-gray-400 text-sm mb-2">help@goshop.com</p>
              <h4 className="font-semibold mb-2 mt-4">Contact Us</h4>
              <p className="text-gray-400 text-sm">+971 234 4556</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Find us Here</h4>
              <p className="text-gray-400 text-sm">Suite 1A, 3F, 37, Amenity Center, Al Hamra, Ras Al Khaimah – UAE</p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 - Project by One-Biz</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
