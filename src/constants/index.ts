// Application constants
export const APP_CONFIG = {
  name: "Marketplace",
  description: "A modern digital marketplace platform",
  version: "1.0.0",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
} as const;

// API endpoints
export const API_ENDPOINTS = {
  auth: {
    login: "/api/auth/login",
    logout: "/api/auth/logout",
    register: "/api/users",
    profile: "/api/auth/profile",
  },
  products: {
    list: "/api/products",
    create: "/api/products",
    detail: (id: string) => `/api/products/${id}`,
    update: (id: string) => `/api/products/${id}`,
    delete: (id: string) => `/api/products/${id}`,
  },
  orders: {
    list: "/api/orders",
    create: "/api/orders",
    detail: (id: string) => `/api/orders/${id}`,
  },
  users: {
    list: "/api/users",
    detail: (id: string) => `/api/users/${id}`,
  },
} as const;

// Pagination defaults
export const PAGINATION = {
  defaultPage: 1,
  defaultLimit: 12,
  maxLimit: 100,
} as const;

// Product categories
export const PRODUCT_CATEGORIES = [
  { id: "electronics", name: "Electronics", slug: "electronics" },
  { id: "clothing", name: "Clothing & Fashion", slug: "clothing" },
  { id: "home", name: "Home & Garden", slug: "home-garden" },
  { id: "sports", name: "Sports & Outdoors", slug: "sports" },
  { id: "books", name: "Books & Media", slug: "books" },
  { id: "toys", name: "Toys & Games", slug: "toys" },
  { id: "automotive", name: "Automotive", slug: "automotive" },
  { id: "health", name: "Health & Beauty", slug: "health" },
] as const;

// Order statuses
export const ORDER_STATUSES = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
} as const;

// User roles
export const USER_ROLES = {
  BUYER: "buyer",
  SELLER: "seller",
  ADMIN: "admin",
} as const;

// Product statuses
export const PRODUCT_STATUSES = {
  ACTIVE: "active",
  INACTIVE: "inactive",
  SOLD: "sold",
} as const;

// Price ranges for filtering
export const PRICE_RANGES = [
  { label: "Under $25", min: 0, max: 25 },
  { label: "$25 - $50", min: 25, max: 50 },
  { label: "$50 - $100", min: 50, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "$200 - $500", min: 200, max: 500 },
  { label: "Over $500", min: 500, max: Infinity },
] as const;

// Sort options
export const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Most Popular", value: "popular" },
  { label: "Best Rating", value: "rating" },
] as const;

// File upload limits
export const UPLOAD_LIMITS = {
  maxFileSize: 5 * 1024 * 1024, // 5MB
  maxFiles: 10,
  allowedTypes: ["image/jpeg", "image/png", "image/webp"],
} as const;

// Validation rules
export const VALIDATION_RULES = {
  password: {
    minLength: 6,
    maxLength: 128,
  },
  product: {
    titleMinLength: 1,
    titleMaxLength: 200,
    descriptionMinLength: 10,
    descriptionMaxLength: 5000,
    maxImages: 10,
  },
  user: {
    nameMinLength: 2,
    nameMaxLength: 100,
  },
} as const;

// Error messages
export const ERROR_MESSAGES = {
  REQUIRED_FIELD: "This field is required",
  INVALID_EMAIL: "Please enter a valid email address",
  PASSWORD_TOO_SHORT: `Password must be at least ${VALIDATION_RULES.password.minLength} characters`,
  PASSWORDS_DONT_MATCH: "Passwords don't match",
  INVALID_CREDENTIALS: "Invalid email or password",
  UNAUTHORIZED: "You are not authorized to perform this action",
  NOT_FOUND: "The requested resource was not found",
  SERVER_ERROR: "An unexpected error occurred. Please try again later",
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: "Login successful",
  LOGOUT_SUCCESS: "Logout successful",
  REGISTRATION_SUCCESS: "Account created successfully",
  PRODUCT_CREATED: "Product created successfully",
  PRODUCT_UPDATED: "Product updated successfully",
  PRODUCT_DELETED: "Product deleted successfully",
  ORDER_CREATED: "Order placed successfully",
  PROFILE_UPDATED: "Profile updated successfully",
} as const;
