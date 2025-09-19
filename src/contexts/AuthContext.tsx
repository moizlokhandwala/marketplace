"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { tokenStorage, jwt, mockAuth } from '@/lib/jwt';
import { User, AuthResponse } from '@/lib/auth-validations';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<AuthResponse>;
  register: (userData: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }) => Promise<AuthResponse>;
  logout: () => void;
  forgotPassword: (email: string) => Promise<{ success: boolean; message?: string; error?: string }>;
  verifyEmail: (token: string) => Promise<{ success: boolean; message?: string; error?: string }>;
  refreshToken: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state on mount
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      const token = tokenStorage.getToken();
      if (token && !jwt.isExpired(token)) {
        const userData = jwt.verify(token);
        if (userData) {
          // In a real app, you'd fetch fresh user data from the API
          // For now, we'll create a user object from the token
          setUser({
            id: userData.userId,
            name: userData.email.split('@')[0], // Fallback name
            email: userData.email,
            role: userData.role,
            emailVerified: true,
            createdAt: new Date(),
            updatedAt: new Date(),
          });
        }
      }
    } catch (error) {
      console.error('Auth initialization error:', error);
      tokenStorage.removeToken();
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string): Promise<AuthResponse> => {
    try {
      const response = await mockAuth.login(email, password);
      
      if (response.success && response.data) {
        tokenStorage.setToken(response.data.token);
        tokenStorage.setRefreshToken(response.data.refreshToken);
        setUser(response.data.user);
        
        return {
          success: true,
          message: 'Login successful',
          data: response.data
        };
      } else {
        return {
          success: false,
          error: response.error || 'Login failed'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred'
      };
    }
  };

  const register = async (userData: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }): Promise<AuthResponse> => {
    try {
      const response = await mockAuth.register(userData);
      
      if (response.success && response.data) {
        tokenStorage.setToken(response.data.token);
        tokenStorage.setRefreshToken(response.data.refreshToken);
        setUser(response.data.user);
        
        return {
          success: true,
          message: 'Registration successful',
          data: response.data
        };
      } else {
        return {
          success: false,
          error: response.error || 'Registration failed'
        };
      }
    } catch (error) {
      return {
        success: false,
        error: 'An unexpected error occurred'
      };
    }
  };

  const logout = () => {
    tokenStorage.removeToken();
    setUser(null);
  };

  const forgotPassword = async (email: string) => {
    return await mockAuth.forgotPassword(email);
  };

  const verifyEmail = async (token: string) => {
    return await mockAuth.verifyEmail(token);
  };

  const refreshToken = async (): Promise<boolean> => {
    try {
      const refreshTokenValue = tokenStorage.getRefreshToken();
      if (!refreshTokenValue) return false;

      // In a real app, you'd call the refresh token API
      // For now, we'll just check if the refresh token is valid
      const tokenData = jwt.verify(refreshTokenValue);
      if (!tokenData) return false;

      // Generate new tokens
      const newToken = jwt.sign({
        userId: tokenData.userId,
        email: tokenData.email,
        role: tokenData.role
      });

      const newRefreshToken = jwt.sign({
        userId: tokenData.userId,
        email: tokenData.email,
        role: tokenData.role
      });

      tokenStorage.setToken(newToken);
      tokenStorage.setRefreshToken(newRefreshToken);

      return true;
    } catch (error) {
      console.error('Token refresh error:', error);
      logout();
      return false;
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
    forgotPassword,
    verifyEmail,
    refreshToken,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for protected routes
export const useRequireAuth = () => {
  const { isAuthenticated, isLoading } = useAuth();
  
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // In a real app, you might redirect to login page
      console.warn('User not authenticated');
    }
  }, [isAuthenticated, isLoading]);

  return { isAuthenticated, isLoading };
};

// Custom hook for role-based access
export const useRequireRole = (requiredRole: string) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  
  const hasRole = isAuthenticated && user?.role === requiredRole;
  
  useEffect(() => {
    if (!isLoading && !hasRole) {
      console.warn(`User does not have required role: ${requiredRole}`);
    }
  }, [hasRole, isLoading, requiredRole]);

  return { hasRole, isLoading };
};
