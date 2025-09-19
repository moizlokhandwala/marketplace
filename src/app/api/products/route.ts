import { NextRequest, NextResponse } from "next/server";
import { 
  mockProducts, 
  getMockProductsWithPagination, 
  getMockProductsByCategory, 
  searchMockProducts 
} from "@/lib/mock-data";

// GET /api/products - Get all products with filtering and pagination
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");

    let filteredProducts = [...mockProducts];

    // Apply category filter
    if (category) {
      filteredProducts = getMockProductsByCategory(category);
    }

    // Apply search filter
    if (search) {
      filteredProducts = searchMockProducts(search);
    }

    // Apply price filters
    if (minPrice) {
      const min = parseFloat(minPrice);
      filteredProducts = filteredProducts.filter(p => p.price >= min);
    }
    if (maxPrice) {
      const max = parseFloat(maxPrice);
      filteredProducts = filteredProducts.filter(p => p.price <= max);
    }

    // Apply pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    return NextResponse.json({
      success: true,
      data: paginatedProducts,
      pagination: {
        page,
        limit,
        total: filteredProducts.length,
        totalPages: Math.ceil(filteredProducts.length / limit),
        hasNext: endIndex < filteredProducts.length,
        hasPrev: page > 1,
      },
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// POST /api/products - Create a new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Mock product creation - generate new product with mock data
    const newProduct = {
      id: `prod-${Date.now()}`,
      title: body.title || "New Product",
      description: body.description || "Product description",
      price: body.price || 0,
      images: body.images || ["https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=500&h=500&fit=crop"],
      category: body.category || "electronics",
      sellerId: "user-2", // Mock seller
      status: "active" as const,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    // In a real app, this would be saved to database
    mockProducts.push(newProduct);
    
    return NextResponse.json({
      success: true,
      message: "Product created successfully",
      data: newProduct,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to create product" },
      { status: 500 }
    );
  }
}
