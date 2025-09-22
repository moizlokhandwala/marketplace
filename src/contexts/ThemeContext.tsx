"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { ClientTheme, ThemeCustomization } from '@/lib/theme/types';
import { defaultTheme } from '@/lib/theme/templates';

interface ThemeContextType {
  theme: ClientTheme | null;
  customization: ThemeCustomization | null;
  isLoading: boolean;
  setTheme: (theme: ClientTheme) => void;
  setCustomization: (customization: ThemeCustomization) => void;
  applyTheme: (themeId: string) => Promise<void>;
  resetToDefault: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
  clientId?: string; // For multi-tenant support
  defaultThemeId?: string;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ 
  children, 
  clientId,
  defaultThemeId 
}) => {
  const [theme, setThemeState] = useState<ClientTheme | null>(null);
  const [customization, setCustomizationState] = useState<ThemeCustomization | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize theme on mount
  useEffect(() => {
    initializeTheme();
  }, [clientId, defaultThemeId]);

  // Apply CSS variables when theme changes
  useEffect(() => {
    if (theme) {
      applyThemeVariables(theme);
    }
  }, [theme]);

  const initializeTheme = async () => {
    setIsLoading(true);
    
    try {
      // In production, this would fetch from your API based on clientId
      // For now, we'll use localStorage or default theme
      const savedTheme = localStorage.getItem(`theme_${clientId || 'default'}`);
      const savedCustomization = localStorage.getItem(`customization_${clientId || 'default'}`);
      
      if (savedTheme) {
        const parsedTheme = JSON.parse(savedTheme) as ClientTheme;
        setThemeState(parsedTheme);
      } else {
        // Create default theme from template
        const defaultClientTheme = createDefaultClientTheme(defaultThemeId);
        setThemeState(defaultClientTheme);
      }

      if (savedCustomization) {
        const parsedCustomization = JSON.parse(savedCustomization) as ThemeCustomization;
        setCustomizationState(parsedCustomization);
      } else {
        setCustomizationState(createDefaultCustomization());
      }
    } catch (error) {
      console.error('Failed to initialize theme:', error);
      // Fallback to default theme
      setThemeState(createDefaultClientTheme());
      setCustomizationState(createDefaultCustomization());
    } finally {
      setIsLoading(false);
    }
  };

  const setTheme = (newTheme: ClientTheme) => {
    setThemeState(newTheme);
    // Save to localStorage (in production, save to API)
    localStorage.setItem(`theme_${clientId || 'default'}`, JSON.stringify(newTheme));
  };

  const setCustomization = (newCustomization: ThemeCustomization) => {
    setCustomizationState(newCustomization);
    // Save to localStorage (in production, save to API)
    localStorage.setItem(`customization_${clientId || 'default'}`, JSON.stringify(newCustomization));
  };

  const applyTheme = async (themeId: string) => {
    setIsLoading(true);
    
    try {
      // In production, fetch theme from API
      // For now, we'll simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Create theme from template (this would come from API)
      const newTheme = createDefaultClientTheme(themeId);
      setTheme(newTheme);
    } catch (error) {
      console.error('Failed to apply theme:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetToDefault = () => {
    const defaultClientTheme = createDefaultClientTheme();
    setTheme(defaultClientTheme);
    setCustomization(createDefaultCustomization());
  };

  const value: ThemeContextType = {
    theme,
    customization,
    isLoading,
    setTheme,
    setCustomization,
    applyTheme,
    resetToDefault,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Helper function to create default client theme
const createDefaultClientTheme = (templateId?: string): ClientTheme => {
  const template = templateId ? 
    require('@/lib/theme/templates').getThemeTemplate(templateId) || defaultTheme : 
    defaultTheme;

  return {
    id: `client_${Date.now()}`,
    name: 'My Marketplace',
    slug: 'my-marketplace',
    colors: template.colors,
    typography: template.typography,
    spacing: template.spacing,
    brand: {
      company: {
        name: 'My Marketplace',
        tagline: 'Your trusted marketplace',
        description: 'Discover amazing products from trusted sellers',
        email: 'hello@mymarketplace.com',
      },
      seo: {
        title: 'My Marketplace - Your trusted marketplace',
        description: 'Discover amazing products from trusted sellers worldwide',
        keywords: ['marketplace', 'ecommerce', 'shopping', 'products'],
      },
    },
    assets: {
      logo: {
        primary: '/logos/default-logo.svg',
        icon: '/logos/default-icon.svg',
      },
      favicon: '/favicon.ico',
      images: {
        placeholder: '/images/placeholder.jpg',
      },
    },
    settings: {
      general: {
        currency: {
          code: 'USD',
          symbol: '$',
          position: 'before',
        },
        language: {
          default: 'en',
          supported: ['en'],
        },
        timezone: 'UTC',
        dateFormat: 'MM/DD/YYYY',
      },
      features: {
        multiVendor: true,
        guestCheckout: true,
        wishlist: true,
        reviews: true,
        chat: false,
        notifications: true,
        analytics: true,
        blog: false,
        coupons: true,
        subscriptions: false,
      },
      payments: {
        methods: ['stripe', 'paypal'],
        currency: 'USD',
        taxIncluded: false,
        shippingRequired: true,
      },
    },
    createdAt: new Date(),
    updatedAt: new Date(),
    isActive: true,
  };
};

// Helper function to create default customization
const createDefaultCustomization = (): ThemeCustomization => ({
  layout: {
    headerStyle: 'modern',
    footerStyle: 'detailed',
    productGridStyle: 'grid',
    categoryStyle: 'cards',
  },
  components: {
    buttons: 'rounded',
    cards: 'elevated',
    inputs: 'outlined',
  },
  animations: {
    enabled: true,
    speed: 'normal',
    effects: ['fade', 'slide'],
  },
});

// Helper function to apply theme variables to CSS
const applyThemeVariables = (theme: ClientTheme) => {
  const root = document.documentElement;
  
  // Apply color variables
  Object.entries(theme.colors.primary).forEach(([key, value]) => {
    root.style.setProperty(`--color-primary-${key}`, value);
  });
  
  Object.entries(theme.colors.secondary).forEach(([key, value]) => {
    root.style.setProperty(`--color-secondary-${key}`, value);
  });
  
  Object.entries(theme.colors.accent).forEach(([key, value]) => {
    root.style.setProperty(`--color-accent-${key}`, value);
  });
  
  Object.entries(theme.colors.neutral).forEach(([key, value]) => {
    root.style.setProperty(`--color-neutral-${key}`, value);
  });

  // Apply status colors
  root.style.setProperty('--color-success', theme.colors.success);
  root.style.setProperty('--color-warning', theme.colors.warning);
  root.style.setProperty('--color-error', theme.colors.error);
  root.style.setProperty('--color-info', theme.colors.info);

  // Apply background colors
  Object.entries(theme.colors.background).forEach(([key, value]) => {
    root.style.setProperty(`--color-bg-${key}`, value);
  });

  // Apply text colors
  Object.entries(theme.colors.text).forEach(([key, value]) => {
    root.style.setProperty(`--color-text-${key}`, value);
  });

  // Apply typography variables
  Object.entries(theme.typography.fontFamily).forEach(([key, value]) => {
    root.style.setProperty(`--font-${key}`, value);
  });

  Object.entries(theme.typography.fontSize).forEach(([key, value]) => {
    root.style.setProperty(`--text-${key}`, value);
  });

  // Apply spacing variables
  Object.entries(theme.spacing.borderRadius).forEach(([key, value]) => {
    root.style.setProperty(`--radius-${key}`, value);
  });

  Object.entries(theme.spacing.spacing).forEach(([key, value]) => {
    root.style.setProperty(`--space-${key}`, value);
  });

  Object.entries(theme.spacing.shadows).forEach(([key, value]) => {
    root.style.setProperty(`--shadow-${key}`, value);
  });

  // Apply brand variables
  root.style.setProperty('--brand-name', `"${theme.brand.company.name}"`);
  root.style.setProperty('--brand-tagline', `"${theme.brand.company.tagline}"`);
};

// Hook for accessing theme colors in components
export const useThemeColors = () => {
  const { theme } = useTheme();
  return theme?.colors || defaultTheme.colors;
};

// Hook for accessing brand information
export const useBrand = () => {
  const { theme } = useTheme();
  return theme?.brand || createDefaultClientTheme().brand;
};

// Hook for accessing theme settings
export const useThemeSettings = () => {
  const { theme } = useTheme();
  return theme?.settings || createDefaultClientTheme().settings;
};
