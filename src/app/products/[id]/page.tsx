import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getMockProductById, mockUsers, mockProducts } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { ProductImageGallery } from "@/components/ui";
import AddToCartButton from "@/components/cart/AddToCartButton";

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getMockProductById(id);
  return {
    title: product ? `${product.title} | Marketplace` : "Product Not Found",
    description: product?.description || "Product details and information",
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getMockProductById(id);
  
  if (!product) {
    notFound();
  }

  const seller = mockUsers.find(user => user.id === product.sellerId);
  
  // Mock reviews data for this product
  const productReviews = [
    {
      id: "review-1",
      productId: product.id,
      userId: "user-1",
      rating: 5,
      comment: "Excellent product! Highly recommended.",
      createdAt: new Date("2024-01-25"),
    },
    {
      id: "review-2", 
      productId: product.id,
      userId: "user-3",
      rating: 4,
      comment: "Good quality, fast delivery.",
      createdAt: new Date("2024-01-22"),
    }
  ];
  
  const averageRating = productReviews.length > 0 
    ? productReviews.reduce((sum, review) => sum + review.rating, 0) / productReviews.length 
    : 0;

  // Get related products (same category, different product)
  const relatedProducts = mockProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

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
            <span className="capitalize text-gray-800">{product.category}</span>
            <span>›</span>
            <span className="text-gray-800 truncate max-w-xs">{product.title}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <ProductImageGallery images={product.images} productTitle={product.title} />
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full capitalize">
                  {product.category}
                </span>
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  In Stock
                </span>
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(averageRating) ? "text-yellow-400" : "text-gray-300"}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-600">
                  {averageRating > 0 ? `${averageRating.toFixed(1)} (${productReviews.length} reviews)` : "No reviews yet"}
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-4xl font-bold text-gray-900">{formatCurrency(product.price)}</span>
                <span className="text-lg text-gray-500 line-through">{formatCurrency(product.price * 1.2)}</span>
                <span className="bg-red-100 text-red-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                  17% OFF
                </span>
              </div>

              {/* Add to Cart */}
              <div className="mb-6">
                <AddToCartButton
                  product={{
                    id: product.id,
                    name: product.title,
                    price: product.price,
                    originalPrice: product.price * 1.2,
                    image: product.images[0],
                    inStock: product.status === 'active',
                    maxQuantity: 10, // Default max quantity
                    seller: {
                      id: product.sellerId,
                      name: seller?.name || "Unknown Seller",
                    },
                  }}
                  showQuantitySelector={true}
                  size="lg"
                />
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                {product.status === 'active' ? (
                  <div className="flex items-center gap-2 text-green-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-medium">In Stock</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-red-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span className="font-medium">
                      {product.status === 'sold' ? 'Sold Out' : 'Not Available'}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Product Description</h3>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>

            {/* Seller Info */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Sold by</h3>
              <div className="flex items-center gap-4">
                {seller?.avatar && (
                  <div className="w-16 h-16 relative rounded-full overflow-hidden border-2 border-yellow-200">
                    <Image
                      src={seller.avatar}
                      alt={seller.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{seller?.name || "Unknown Seller"}</h4>
                  <p className="text-sm text-gray-600 capitalize">{seller?.role}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex text-yellow-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className="text-sm">★</span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">4.8 (127 reviews)</span>
                  </div>
                </div>
                <Link
                  href={`/sellers/${seller?.id}`}
                  className="bg-yellow-100 hover:bg-yellow-200 text-yellow-800 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  View Store
                </Link>
              </div>
            </div>

            {/* Purchase Actions */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 sticky top-4">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <label className="text-sm font-medium text-gray-700">Quantity:</label>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button className="px-3 py-2 text-gray-600 hover:text-gray-800">−</button>
                    <input
                      type="number"
                      min="1"
                      defaultValue="1"
                      className="w-16 text-center border-0 focus:ring-0"
                    />
                    <button className="px-3 py-2 text-gray-600 hover:text-gray-800">+</button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <button className="bg-brand-gradient text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all transform hover:scale-105">
                    🛒 Add to Cart
                  </button>
                  <button className="bg-yellow-500 hover:bg-yellow-600 text-white py-3 px-6 rounded-xl font-semibold transition-colors">
                    ⚡ Buy Now
                  </button>
                </div>
                
                <button className="w-full border-2 border-gray-300 hover:border-yellow-400 text-gray-700 py-3 px-6 rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  Add to Wishlist
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
            {productReviews.length > 0 ? (
              <div className="space-y-6">
                {productReviews.map((review) => {
                  const reviewUser = mockUsers.find(u => u.id === review.userId);
                  return (
                    <div key={review.id} className="flex gap-4 p-6 bg-gray-50 rounded-xl">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 relative rounded-full overflow-hidden">
                          {reviewUser?.avatar ? (
                            <Image
                              src={reviewUser.avatar}
                              alt={reviewUser.name}
                              fill
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                              <span className="text-gray-600 text-sm font-medium">
                                {reviewUser?.name?.charAt(0) || 'U'}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-gray-900">{reviewUser?.name || 'Anonymous'}</h4>
                          <div className="flex text-yellow-400">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <span key={i} className="text-sm">{i < review.rating ? "★" : "☆"}</span>
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-700 mb-2">{review.comment}</p>
                        <p className="text-sm text-gray-500">{review.createdAt.toLocaleDateString()}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No reviews yet</h3>
                <p className="text-gray-600 mb-6">Be the first to review this product and help others make informed decisions!</p>
                <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
                  Write a Review
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  href={`/products/${relatedProduct.id}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-lg transition-all"
                >
                  <div className="relative aspect-square">
                    <Image
                      src={relatedProduct.images[0]}
                      alt={relatedProduct.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{relatedProduct.title}</h3>
                    <p className="text-lg font-bold text-gray-900">{formatCurrency(relatedProduct.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
