import { NextRequest, NextResponse } from "next/server";

// POST /api/auth/logout - User logout
export async function POST(request: NextRequest) {
  try {
    // TODO: Clear authentication cookie
    // TODO: Invalidate token (if using token blacklist)
    
    const response = NextResponse.json({
      success: true,
      message: "Logout successful",
    });
    
    // Clear the auth cookie
    response.cookies.set("auth-token", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 0,
    });
    
    return response;
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to logout" },
      { status: 500 }
    );
  }
}
