import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getMockProductsByCategory, mockCategories } from "@/lib/mock-data";
import CategoryFilters from "@/components/ui/CategoryFilters";
import ProductGrid from "@/components/ui/ProductGrid";
import SortDropdown from "@/components/ui/SortDropdown";

interface CategoryPageProps {
  params: {
    category: string;
  };
  searchParams: {
    sort?: string;
    priceMin?: string;
    priceMax?: string;
    rating?: string;
    page?: string;
  };
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const categoryName = params.category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  return {
    title: `${categoryName} | Go Shop Marketplace`,
    description: `Browse ${categoryName.toLowerCase()} products from trusted sellers across the UAE`,
  };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const categorySlug = params.category;
  const categoryName = categorySlug.replace(/-/g, ' ');
  
  // Find category info
  const category = mockCategories.find(cat => 
    cat.name.toLowerCase().replace(/[^a-z0-9]/g, '-') === categorySlug ||
    cat.id === categoryName
  );

  // Map category names to mock data categories
  const categoryMapping: Record<string, string> = {
    'men-s-fashion': 'clothing',
    'women-s-fashion': 'clothing',
    'kids-baby-maternity': 'clothing',
    'healthcare': 'home',
    'beauty-care': 'accessories',
    'pet-supplies': 'home',
    'home-furniture': 'home',
    'sports-outdoor': 'sports',
    'jewelry-watches': 'accessories',
    'travel-luggage': 'accessories',
    'electronics': 'electronics',
    'books-media': 'accessories'
  };

  // Get products for this category
  const mappedCategory = categoryMapping[categorySlug] || categoryName || categorySlug;
  let products = getMockProductsByCategory(mappedCategory);
  
  // If still no products found, get all products as fallback
  if (products.length === 0) {
    products = getMockProductsByCategory('electronics').concat(
      getMockProductsByCategory('clothing'),
      getMockProductsByCategory('home'),
      getMockProductsByCategory('sports'),
      getMockProductsByCategory('accessories')
    ).slice(0, 12); // Limit to 12 products for demo
  }

  // Apply filters
  const priceMin = searchParams.priceMin ? parseFloat(searchParams.priceMin) : undefined;
  const priceMax = searchParams.priceMax ? parseFloat(searchParams.priceMax) : undefined;
  const minRating = searchParams.rating ? parseFloat(searchParams.rating) : undefined;
  const sortBy = searchParams.sort || 'relevance';
  const currentPage = parseInt(searchParams.page || '1');

  // Filter products
  let filteredProducts = products.filter(product => {
    if (priceMin && product.price < priceMin) return false;
    if (priceMax && product.price > priceMax) return false;
    // For rating, we'll simulate it since our mock data doesn't have ratings
    // Use product ID to generate consistent rating
    const simulatedRating = 3 + (parseInt(product.id.slice(-1)) % 3);
    if (minRating && simulatedRating < minRating) return false;
    return true;
  });

  // Sort products
  switch (sortBy) {
    case 'price-low':
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      filteredProducts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case 'rating':
      // Simulate rating sort using consistent product-based values
      filteredProducts.sort((a, b) => {
        const ratingA = 3 + (parseInt(a.id.slice(-1)) % 3);
        const ratingB = 3 + (parseInt(b.id.slice(-1)) % 3);
        return ratingB - ratingA;
      });
      break;
    default:
      // Keep original order for relevance
      break;
  }

  // Pagination
  const itemsPerPage = 12;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const displayName = category?.name || categoryName.replace(/\b\w/g, l => l.toUpperCase());

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-yellow-600 transition-colors">Home</Link>
            <span>›</span>
            <Link href="/categories" className="hover:text-yellow-600 transition-colors">Categories</Link>
            <span>›</span>
            <span className="text-gray-800">{displayName}</span>
          </nav>
        </div>
      </div>

      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{displayName}</h1>
              <p className="text-gray-600">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
              </p>
            </div>
            
            {/* Sort Dropdown */}
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-gray-700">Sort by:</label>
              <SortDropdown category={categorySlug} currentSort={sortBy} />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside className="w-80 flex-shrink-0">
            <CategoryFilters 
              category={categorySlug}
              currentFilters={{
                priceMin,
                priceMax,
                rating: minRating,
                sort: sortBy
              }}
            />
          </aside>

          {/* Products Grid */}
          <main className="flex-1">
            <ProductGrid 
              products={paginatedProducts}
              totalProducts={filteredProducts.length}
              currentPage={currentPage}
              totalPages={totalPages}
              category={categorySlug}
            />
          </main>
        </div>
      </div>
    </div>
  );
}
