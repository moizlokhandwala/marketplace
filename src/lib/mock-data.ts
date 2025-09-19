// Mock data for UI development
import { User, Product, Order } from "./validations";

// Mock Users
export const mockUsers: User[] = [
  {
    id: "user-1",
    email: "john.doe@example.com",
    name: "John Doe",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    role: "buyer",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "user-2",
    email: "jane.smith@example.com",
    name: "Jane Smith",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    role: "seller",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
  },
  {
    id: "user-3",
    email: "admin@marketplace.com",
    name: "Admin User",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    role: "admin",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
];

// Mock Products
export const mockProducts: Product[] = [
  {
    id: "prod-1",
    title: "Wireless Bluetooth Headphones",
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.",
    price: 199.99,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop",
    ],
    category: "electronics",
    sellerId: "user-2",
    status: "active",
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-20"),
  },
  {
    id: "prod-2",
    title: "Organic Cotton T-Shirt",
    description: "Comfortable and sustainable organic cotton t-shirt available in multiple colors. Made from 100% organic materials.",
    price: 29.99,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=500&h=500&fit=crop",
    ],
    category: "clothing",
    sellerId: "user-2",
    status: "active",
    createdAt: new Date("2024-01-18"),
    updatedAt: new Date("2024-01-18"),
  },
  {
    id: "prod-3",
    title: "Smart Home Security Camera",
    description: "1080p HD security camera with night vision, motion detection, and smartphone app integration.",
    price: 149.99,
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop",
    ],
    category: "electronics",
    sellerId: "user-2",
    status: "active",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "prod-4",
    title: "Ceramic Coffee Mug Set",
    description: "Beautiful handcrafted ceramic coffee mugs. Set of 4 mugs perfect for your morning coffee routine.",
    price: 45.99,
    images: [
      "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=500&h=500&fit=crop",
    ],
    category: "home",
    sellerId: "user-2",
    status: "active",
    createdAt: new Date("2024-01-12"),
    updatedAt: new Date("2024-01-12"),
  },
  {
    id: "prod-5",
    title: "Yoga Mat Premium",
    description: "Non-slip premium yoga mat with excellent grip and cushioning. Perfect for all types of yoga practice.",
    price: 79.99,
    images: [
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=500&fit=crop",
    ],
    category: "sports",
    sellerId: "user-2",
    status: "active",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
  },
  {
    id: "prod-6",
    title: "Leather Wallet",
    description: "Genuine leather wallet with RFID blocking technology. Multiple card slots and bill compartments.",
    price: 89.99,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
    ],
    category: "accessories",
    sellerId: "user-2",
    status: "active",
    createdAt: new Date("2024-01-08"),
    updatedAt: new Date("2024-01-08"),
  },
];

// Mock Orders
export const mockOrders: Order[] = [
  {
    id: "order-1",
    buyerId: "user-1",
    sellerId: "user-2",
    productId: "prod-1",
    quantity: 1,
    totalAmount: 199.99,
    status: "delivered",
    shippingAddress: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA",
    },
    createdAt: new Date("2024-01-25"),
    updatedAt: new Date("2024-01-30"),
  },
  {
    id: "order-2",
    buyerId: "user-1",
    sellerId: "user-2",
    productId: "prod-2",
    quantity: 2,
    totalAmount: 59.98,
    status: "shipped",
    shippingAddress: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA",
    },
    createdAt: new Date("2024-01-28"),
    updatedAt: new Date("2024-01-29"),
  },
  {
    id: "order-3",
    buyerId: "user-1",
    sellerId: "user-2",
    productId: "prod-4",
    quantity: 1,
    totalAmount: 45.99,
    status: "pending",
    shippingAddress: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA",
    },
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01"),
  },
];

// Mock Categories
export const mockCategories = [
  { id: "electronics", name: "Electronics", count: 2 },
  { id: "clothing", name: "Clothing & Fashion", count: 1 },
  { id: "home", name: "Home & Garden", count: 1 },
  { id: "sports", name: "Sports & Outdoors", count: 1 },
  { id: "accessories", name: "Accessories", count: 1 },
];

// Mock Reviews
export const mockReviews = [
  {
    id: "review-1",
    userId: "user-1",
    productId: "prod-1",
    rating: 5,
    comment: "Amazing headphones! Great sound quality and battery life.",
    createdAt: new Date("2024-02-01"),
    user: {
      name: "John Doe",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
  },
  {
    id: "review-2",
    userId: "user-1",
    productId: "prod-2",
    rating: 4,
    comment: "Very comfortable t-shirt, good quality material.",
    createdAt: new Date("2024-02-02"),
    user: {
      name: "John Doe",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    },
  },
];

// Helper functions for mock data
export function getMockProductById(id: string): Product | undefined {
  return mockProducts.find(product => product.id === id);
}

export function getMockProductsByCategory(category: string): Product[] {
  return mockProducts.filter(product => product.category === category);
}

export function getMockUserById(id: string): User | undefined {
  return mockUsers.find(user => user.id === id);
}

export function getMockOrdersByUserId(userId: string): Order[] {
  return mockOrders.filter(order => order.buyerId === userId || order.sellerId === userId);
}

export function searchMockProducts(query: string): Product[] {
  const lowercaseQuery = query.toLowerCase();
  return mockProducts.filter(product => 
    product.title.toLowerCase().includes(lowercaseQuery) ||
    product.description.toLowerCase().includes(lowercaseQuery)
  );
}

export function getMockProductsWithPagination(page: number = 1, limit: number = 12) {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedProducts = mockProducts.slice(startIndex, endIndex);
  
  return {
    data: paginatedProducts,
    pagination: {
      page,
      limit,
      total: mockProducts.length,
      totalPages: Math.ceil(mockProducts.length / limit),
      hasNext: endIndex < mockProducts.length,
      hasPrev: page > 1,
    },
  };
}
