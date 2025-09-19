import { NextRequest } from "next/server";

export interface JWTPayload {
  userId: string;
  email: string;
  role: "buyer" | "seller" | "admin";
  iat: number;
  exp: number;
}

/**
 * Mock JWT functions for UI development
 */
export async function signToken(payload: Omit<JWTPayload, "iat" | "exp">): Promise<string> {
  // Mock implementation - just return a fake token
  return `mock_token_${payload.userId}_${Date.now()}`;
}

/**
 * Mock token verification
 */
export async function verifyToken(token: string): Promise<JWTPayload> {
  // Mock implementation - return a fake payload
  return {
    userId: "mock-user-1",
    email: "user@example.com",
    role: "buyer",
    iat: Date.now(),
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
  };
}

/**
 * Mock current user for UI development
 */
export async function getCurrentUser(request?: NextRequest): Promise<JWTPayload | null> {
  // Mock implementation - return a fake user for UI development
  return {
    userId: "mock-user-1",
    email: "john.doe@example.com",
    role: "buyer",
    iat: Date.now(),
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
}

/**
 * Mock authentication cookie functions
 */
export async function setAuthCookie(token: string) {
  // Mock implementation - just log for UI development
  console.log("Mock: Setting auth cookie", token);
}

/**
 * Mock clear authentication cookie
 */
export async function clearAuthCookie() {
  // Mock implementation - just log for UI development
  console.log("Mock: Clearing auth cookie");
}

/**
 * Hash a password
 */
export async function hashPassword(password: string): Promise<string> {
  // TODO: Implement proper password hashing with bcrypt
  // For now, this is a placeholder
  return `hashed_${password}`;
}

/**
 * Verify a password
 */
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  // TODO: Implement proper password verification with bcrypt
  // For now, this is a placeholder
  return hashedPassword === `hashed_${password}`;
}

/**
 * Check if user has required role
 */
export function hasRole(user: JWTPayload | null, requiredRole: string | string[]): boolean {
  if (!user) return false;
  
  const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
  return roles.includes(user.role);
}

/**
 * Check if user is admin
 */
export function isAdmin(user: JWTPayload | null): boolean {
  return hasRole(user, "admin");
}

/**
 * Check if user is seller
 */
export function isSeller(user: JWTPayload | null): boolean {
  return hasRole(user, ["seller", "admin"]);
}
