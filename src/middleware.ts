import { NextRequest, NextResponse } from "next/server";

// Define protected routes that require authentication
const protectedRoutes = [
  "/dashboard",
  "/profile",
  "/orders",
  "/sell",
  "/admin",
];

// Define admin-only routes
const adminRoutes = [
  "/admin",
];

// Define public routes that should redirect authenticated users
const publicRoutes = [
  "/auth/login",
  "/auth/register",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Get the token from cookies (try both possible names)
  const token = request.cookies.get("auth-token")?.value || 
                request.cookies.get("auth_token")?.value;
  
  // For client-side routes, we can't check localStorage in middleware
  // So we'll be more permissive and let the client-side auth handle it
  const isAuthenticated = !!token;
  
  // TODO: Get user role from decoded token
  const userRole: string = "buyer"; // This should come from the decoded token
  
  // Check if the current path is protected
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  );
  
  // Check if the current path is admin-only
  const isAdminRoute = adminRoutes.some(route => 
    pathname.startsWith(route)
  );
  
  // Check if the current path is public (should redirect if authenticated)
  const isPublicRoute = publicRoutes.some(route => 
    pathname.startsWith(route)
  );
  
  // Temporarily disable middleware auth check - let client-side handle it
  // The issue is middleware can't access localStorage where our tokens are stored
  // if (isProtectedRoute && !isAuthenticated) {
  //   const loginUrl = new URL("/auth/login", request.url);
  //   loginUrl.searchParams.set("redirect", pathname);
  //   return NextResponse.redirect(loginUrl);
  // }
  
  // Redirect non-admin users from admin routes
  if (isAdminRoute && (!isAuthenticated || userRole !== "admin")) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  
  // Redirect authenticated users from public routes
  if (isPublicRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }
  
  // Add security headers
  const response = NextResponse.next();
  
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Content-Security-Policy",
    "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;"
  );
  
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    "/((?!api|_next/static|_next/image|favicon.ico|public).*)",
  ],
};
