import { z } from "zod";

// User validation schemas
export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string().min(2, "Name must be at least 2 characters"),
  avatar: z.string().url().optional(),
  role: z.enum(["buyer", "seller", "admin"]),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Product validation schemas
export const productSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.number().positive("Price must be positive"),
  images: z.array(z.string().url()),
  category: z.string(),
  sellerId: z.string(),
  status: z.enum(["active", "inactive", "sold"]),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Order validation schemas
export const orderSchema = z.object({
  id: z.string(),
  buyerId: z.string(),
  sellerId: z.string(),
  productId: z.string(),
  quantity: z.number().positive(),
  totalAmount: z.number().positive(),
  status: z.enum(["pending", "confirmed", "shipped", "delivered", "cancelled"]),
  shippingAddress: z.object({
    street: z.string(),
    city: z.string(),
    state: z.string(),
    zipCode: z.string(),
    country: z.string(),
  }),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Form validation schemas
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const createProductSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.number().positive("Price must be positive"),
  category: z.string().min(1, "Category is required"),
  images: z.array(z.string().url()).min(1, "At least one image is required"),
});

// Type exports
export type User = z.infer<typeof userSchema>;
export type Product = z.infer<typeof productSchema>;
export type Order = z.infer<typeof orderSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type CreateProductInput = z.infer<typeof createProductSchema>;
