// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5065/api';

// Types for API responses
export interface ApiProduct {
  id: number;
  name: string;
  description?: string;
  detailedDescription?: string;
  price: number;
  compareAtPrice?: number;
  sku?: string;
  stockQuantity: number;
  slug: string;
  isActive: boolean;
  isFeatured: boolean;
  isDigital: boolean;
  weight?: number;
  dimensions?: string;
  categoryId: number;
  sellerId: string;
  createdAt: string;
  updatedAt: string;
  category?: ApiCategory;
  seller?: ApiUser;
  productImages: ApiProductImage[];
  productAttributes: ApiProductAttribute[];
  reviews: ApiReview[];
  discountPercentage?: number;
  averageRating: number;
  reviewCount: number;
  primaryImageUrl?: string;
}

export interface ApiCategory {
  id: number;
  name: string;
  description?: string;
  imageUrl?: string;
  slug: string;
  parentCategoryId?: number;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  parentCategory?: ApiCategory;
  subCategories: ApiCategory[];
  productCount: number;
}

export interface ApiUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  bio?: string;
  profileImageUrl?: string;
  isVerified: boolean;
  roles: string[];
  createdAt: string;
}

export interface ApiProductImage {
  id: number;
  productId: number;
  imageUrl: string;
  altText?: string;
  sortOrder: number;
  isPrimary: boolean;
  createdAt: string;
}

export interface ApiProductAttribute {
  id: number;
  productId: number;
  name: string;
  value: string;
  sortOrder: number;
}

export interface ApiReview {
  id: number;
  productId: number;
  userId: string;
  rating: number;
  title?: string;
  comment?: string;
  isVerified: boolean;
  isApproved: boolean;
  createdAt: string;
  updatedAt: string;
  user?: ApiUser;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// API Client Class
class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error(`API request failed for ${endpoint}:`, error);
      throw error;
    }
  }

  // Products API
  async getProducts(params?: {
    page?: number;
    pageSize?: number;
    category?: string;
    featured?: boolean;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    sortBy?: string;
  }): Promise<ApiProduct[]> {
    const searchParams = new URLSearchParams();
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          searchParams.append(key, value.toString());
        }
      });
    }

    const endpoint = `/products${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
    return this.request<ApiProduct[]>(endpoint);
  }

  async getProduct(id: number): Promise<ApiProduct> {
    return this.request<ApiProduct>(`/products/${id}`);
  }

  async getFeaturedProducts(limit: number = 8): Promise<ApiProduct[]> {
    return this.request<ApiProduct[]>(`/products/featured?limit=${limit}`);
  }

  async getProductsByCategory(categorySlug: string, page: number = 1, pageSize: number = 12): Promise<ApiProduct[]> {
    return this.request<ApiProduct[]>(`/products/by-category/${categorySlug}?page=${page}&pageSize=${pageSize}`);
  }

  // Categories API
  async getCategories(includeSubCategories: boolean = true): Promise<ApiCategory[]> {
    return this.request<ApiCategory[]>(`/categories?includeSubCategories=${includeSubCategories}`);
  }

  async getCategory(id: number): Promise<ApiCategory> {
    return this.request<ApiCategory>(`/categories/${id}`);
  }

  async getCategoryBySlug(slug: string): Promise<ApiCategory> {
    return this.request<ApiCategory>(`/categories/by-slug/${slug}`);
  }

  async getFeaturedCategories(limit: number = 6): Promise<ApiCategory[]> {
    return this.request<ApiCategory[]>(`/categories/featured?limit=${limit}`);
  }

  // Auth API
  async login(email: string, password: string): Promise<{
    token: string;
    refreshToken: string;
    user: ApiUser;
    expiresAt: string;
  }> {
    return this.request<{
      token: string;
      refreshToken: string;
      user: ApiUser;
      expiresAt: string;
    }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(userData: {
    email: string;
    password: string;
    confirmPassword: string;
    firstName: string;
    lastName: string;
    bio?: string;
  }): Promise<{
    token: string;
    refreshToken: string;
    user: ApiUser;
    expiresAt: string;
  }> {
    return this.request<{
      token: string;
      refreshToken: string;
      user: ApiUser;
      expiresAt: string;
    }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async getCurrentUser(token: string): Promise<ApiUser> {
    return this.request<ApiUser>('/auth/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
}

// Create and export API client instance
export const apiClient = new ApiClient(API_BASE_URL);

// Utility functions for data transformation
export function transformApiProductToMockProduct(apiProduct: ApiProduct) {
  return {
    id: apiProduct.id,
    title: apiProduct.name,
    description: apiProduct.description || '',
    price: apiProduct.price,
    compareAtPrice: apiProduct.compareAtPrice,
    category: apiProduct.category?.name || '',
    categorySlug: apiProduct.category?.slug || '',
    images: apiProduct.productImages.map(img => img.imageUrl),
    rating: apiProduct.averageRating,
    reviewCount: apiProduct.reviewCount,
    inStock: apiProduct.stockQuantity > 0,
    stockQuantity: apiProduct.stockQuantity,
    isFeatured: apiProduct.isFeatured,
    seller: apiProduct.seller ? {
      id: apiProduct.seller.id,
      name: `${apiProduct.seller.firstName} ${apiProduct.seller.lastName}`,
      email: apiProduct.seller.email,
      verified: apiProduct.seller.isVerified,
      avatar: apiProduct.seller.profileImageUrl,
    } : undefined,
    attributes: apiProduct.productAttributes.reduce((acc, attr) => {
      acc[attr.name] = attr.value;
      return acc;
    }, {} as Record<string, string>),
    slug: apiProduct.slug,
    sku: apiProduct.sku,
    weight: apiProduct.weight,
    dimensions: apiProduct.dimensions,
    createdAt: apiProduct.createdAt,
    updatedAt: apiProduct.updatedAt,
  };
}

export function transformApiCategoryToMockCategory(apiCategory: ApiCategory) {
  return {
    id: apiCategory.id,
    name: apiCategory.name,
    description: apiCategory.description || '',
    slug: apiCategory.slug,
    image: apiCategory.imageUrl || `https://picsum.photos/150/150?random=${apiCategory.id}`,
    productCount: apiCategory.productCount,
    parentId: apiCategory.parentCategoryId,
    subCategories: apiCategory.subCategories.map(transformApiCategoryToMockCategory),
    isActive: apiCategory.isActive,
    sortOrder: apiCategory.sortOrder,
  };
}

// Error handling utility
export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number,
    public response?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

// Response interceptor for error handling
export async function handleApiResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(
      errorData.message || `HTTP error! status: ${response.status}`,
      response.status,
      errorData
    );
  }

  return response.json();
}
