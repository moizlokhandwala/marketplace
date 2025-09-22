// JWT utility functions for client-side token management
// Note: In production, use proper JWT libraries and secure token handling

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
  exp: number;
  iat: number;
}

// Mock JWT functions for development
export const jwt = {
  // Create a mock JWT token
  sign: (payload: Omit<TokenPayload, 'exp' | 'iat'>): string => {
    const now = Math.floor(Date.now() / 1000);
    const fullPayload: TokenPayload = {
      ...payload,
      iat: now,
      exp: now + (24 * 60 * 60), // 24 hours
    };
    
    // In development, we'll use base64 encoding (NOT secure for production)
    return btoa(JSON.stringify(fullPayload));
  },

  // Verify and decode a mock JWT token
  verify: (token: string): TokenPayload | null => {
    try {
      const decoded = JSON.parse(atob(token)) as TokenPayload;
      
      // Check if token is expired
      const now = Math.floor(Date.now() / 1000);
      if (decoded.exp < now) {
        return null;
      }
      
      return decoded;
    } catch {
      return null;
    }
  },

  // Check if token is expired
  isExpired: (token: string): boolean => {
    try {
      const decoded = JSON.parse(atob(token)) as TokenPayload;
      const now = Math.floor(Date.now() / 1000);
      return decoded.exp < now;
    } catch {
      return true;
    }
  },

  // Get token expiration time
  getExpiration: (token: string): Date | null => {
    try {
      const decoded = JSON.parse(atob(token)) as TokenPayload;
      return new Date(decoded.exp * 1000);
    } catch {
      return null;
    }
  }
};

// Token storage utilities
export const tokenStorage = {
  // Get token from localStorage
  getToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('auth_token');
  },

  // Set token in localStorage and cookies
  setToken: (token: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('auth_token', token);
    // Also set as cookie for middleware compatibility
    document.cookie = `auth_token=${token}; path=/; max-age=${24 * 60 * 60}; SameSite=Lax`;
  },

  // Remove token from localStorage and cookies
  removeToken: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
    // Also clear cookies
    document.cookie = 'auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  },

  // Get refresh token
  getRefreshToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('refresh_token');
  },

  // Set refresh token
  setRefreshToken: (token: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('refresh_token', token);
  },

  // Get user data from token
  getUserFromToken: (): TokenPayload | null => {
    const token = tokenStorage.getToken();
    if (!token) return null;
    return jwt.verify(token);
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    const token = tokenStorage.getToken();
    if (!token) return false;
    return !jwt.isExpired(token);
  }
};

// Mock user database for development
export const mockUsers = [
  {
    id: "user-1",
    name: "John Doe",
    email: "john@example.com",
    password: "password123", // In production, this would be hashed
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    role: "customer",
    emailVerified: true,
    phone: "+971 50 123 4567",
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "user-2",
    name: "Jane Smith",
    email: "jane@example.com",
    password: "password123",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    role: "seller",
    emailVerified: true,
    phone: "+971 50 987 6543",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
  },
  {
    id: "user-3",
    name: "Admin User",
    email: "admin@goshop.com",
    password: "admin123",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    role: "admin",
    emailVerified: true,
    phone: "+971 50 555 0000",
    createdAt: new Date("2024-01-01"),
    updatedAt: new Date("2024-01-01"),
  },
  {
    id: "user-4",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    password: "password123",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    role: "customer",
    emailVerified: false,
    phone: "+971 50 111 2222",
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-20"),
  }
];

// Mock authentication functions
export const mockAuth = {
  // Login function
  login: async (email: string, password: string): Promise<{
    success: boolean;
    data?: any;
    error?: string;
  }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = mockUsers.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return {
        success: false,
        error: "Invalid email or password"
      };
    }

    const token = jwt.sign({
      userId: user.id,
      email: user.email,
      role: user.role
    });

    const refreshToken = jwt.sign({
      userId: user.id,
      email: user.email,
      role: user.role
    });

    return {
      success: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          avatar: user.avatar,
          role: user.role,
          emailVerified: user.emailVerified
        },
        token,
        refreshToken
      }
    };
  },

  // Register function
  register: async (userData: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }): Promise<{
    success: boolean;
    data?: any;
    error?: string;
  }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === userData.email);
    if (existingUser) {
      return {
        success: false,
        error: "An account with this email already exists"
      };
    }

    // Create new user
    const newUser = {
      id: `user-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      password: userData.password,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=f59e0b&color=fff`,
      role: "customer",
      emailVerified: false,
      phone: userData.phone || '',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Add to mock database
    mockUsers.push(newUser);

    const token = jwt.sign({
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role
    });

    const refreshToken = jwt.sign({
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role
    });

    return {
      success: true,
      data: {
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          avatar: newUser.avatar,
          role: newUser.role,
          emailVerified: newUser.emailVerified
        },
        token,
        refreshToken
      }
    };
  },

  // Forgot password function
  forgotPassword: async (email: string): Promise<{
    success: boolean;
    message?: string;
    error?: string;
  }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = mockUsers.find(u => u.email === email);
    if (!user) {
      return {
        success: false,
        error: "No account found with this email address"
      };
    }

    return {
      success: true,
      message: "Password reset instructions have been sent to your email"
    };
  },

  // Verify email function
  verifyEmail: async (token: string): Promise<{
    success: boolean;
    message?: string;
    error?: string;
  }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // In a real app, you'd verify the token and update the user
    return {
      success: true,
      message: "Email verified successfully"
    };
  }
};
