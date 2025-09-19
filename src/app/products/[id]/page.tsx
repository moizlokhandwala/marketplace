import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getMockProductById, mockUsers, mockReviews } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

interface ProductPageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getMockProductById(params.id);
  return {
    title: product ? `${product.title} | Marketplace` : "Product Not Found",
    description: product?.description || "Product details and information",
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = getMockProductById(params.id);
  
  if (!product) {
    notFound();
  }

  const seller = mockUsers.find(user => user.id === product.sellerId);
  const productReviews = mockReviews.filter(review => review.productId === product.id);
  const averageRating = productReviews.length > 0 
    ? productReviews.reduce((sum, review) => sum + review.rating, 0) / productReviews.length 
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-square relative rounded-lg overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.slice(0, 4).map((image, index) => (
              <div key={index} className="aspect-square relative rounded-md overflow-hidden">
                <Image
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{product.title}</h1>
            <p className="text-gray-600 capitalize">{product.category}</p>
            {averageRating > 0 && (
              <div className="flex items-center gap-2 mt-2">
                <div className="flex text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>{i < Math.floor(averageRating) ? "★" : "☆"}</span>
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  ({averageRating.toFixed(1)}) • {productReviews.length} reviews
                </span>
              </div>
            )}
          </div>

          <div className="text-3xl font-bold text-green-600">
            {formatCurrency(product.price)}
          </div>

          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-gray-700">{product.description}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Seller</h3>
            <div className="flex items-center gap-3">
              {seller?.avatar && (
                <div className="w-12 h-12 relative rounded-full overflow-hidden">
                  <Image
                    src={seller.avatar}
                    alt={seller.name}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div>
                <p className="font-medium">{seller?.name || "Unknown Seller"}</p>
                <p className="text-sm text-gray-600 capitalize">{seller?.role}</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex gap-3">
              <input
                type="number"
                min="1"
                defaultValue="1"
                className="w-20 border rounded-md px-3 py-2"
              />
              <button className="flex-1 bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors">
                Add to Cart
              </button>
            </div>
            <button className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700 transition-colors">
              Buy Now
            </button>
            <button className="w-full border border-gray-300 py-3 rounded-md hover:bg-gray-50 transition-colors">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        <div className="bg-white rounded-lg border p-6">
          <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review this product!</p>
        </div>
      </div>
    </div>
  );
}
