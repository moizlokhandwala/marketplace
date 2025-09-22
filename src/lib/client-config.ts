// Client Configuration Management for Multi-Tenant Marketplace Platform

import { ClientTheme, ThemeTemplate } from './theme/types';
import { themeTemplates } from './theme/templates';

export interface ClientConfig {
  id: string;
  slug: string; // URL-friendly identifier (subdomain or custom domain)
  
  // Subscription Information
  subscription: {
    plan: 'starter' | 'professional' | 'enterprise' | 'custom';
    status: 'active' | 'inactive' | 'suspended' | 'trial';
    startDate: Date;
    endDate?: Date;
    trialEndsAt?: Date;
    features: string[]; // Enabled features for this plan
  };
  
  // Client Information
  client: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    address?: {
      street: string;
      city: string;
      state: string;
      country: string;
      zipCode: string;
    };
  };
  
  // Domain Configuration
  domain: {
    type: 'subdomain' | 'custom';
    subdomain?: string; // e.g., 'client' in client.marketplace.com
    customDomain?: string; // e.g., 'shop.clientdomain.com'
    sslEnabled: boolean;
  };
  
  // Theme Configuration
  theme: ClientTheme;
  
  // Feature Limits (based on subscription plan)
  limits: {
    products: number;
    sellers: number;
    orders: number;
    storage: number; // in MB
    bandwidth: number; // in GB
    customPages: number;
    apiCalls: number; // per month
  };
  
  // Analytics & Tracking
  analytics?: {
    googleAnalyticsId?: string;
    facebookPixelId?: string;
    hotjarId?: string;
    customScripts?: string[];
  };
  
  // Integrations
  integrations?: {
    email?: {
      provider: 'sendgrid' | 'mailgun' | 'ses';
      apiKey: string;
      fromEmail: string;
    };
    sms?: {
      provider: 'twilio' | 'nexmo';
      apiKey: string;
      fromNumber: string;
    };
    storage?: {
      provider: 'aws' | 'cloudinary' | 'uploadcare';
      config: Record<string, any>;
    };
  };
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date;
  isActive: boolean;
}

// Subscription Plans Configuration
export const subscriptionPlans = {
  starter: {
    name: 'Starter',
    price: 29,
    currency: 'USD',
    interval: 'monthly',
    features: [
      'Up to 100 products',
      'Up to 5 sellers',
      'Basic theme customization',
      'Email support',
      'SSL certificate',
      '1GB storage',
      '10GB bandwidth',
    ],
    limits: {
      products: 100,
      sellers: 5,
      orders: 1000,
      storage: 1024, // 1GB in MB
      bandwidth: 10, // 10GB
      customPages: 5,
      apiCalls: 10000,
    },
  },
  professional: {
    name: 'Professional',
    price: 79,
    currency: 'USD',
    interval: 'monthly',
    features: [
      'Up to 1,000 products',
      'Up to 50 sellers',
      'Advanced theme customization',
      'Custom domain',
      'Priority support',
      'Analytics dashboard',
      '10GB storage',
      '100GB bandwidth',
      'Custom pages',
      'API access',
    ],
    limits: {
      products: 1000,
      sellers: 50,
      orders: 10000,
      storage: 10240, // 10GB in MB
      bandwidth: 100, // 100GB
      customPages: 20,
      apiCalls: 100000,
    },
  },
  enterprise: {
    name: 'Enterprise',
    price: 199,
    currency: 'USD',
    interval: 'monthly',
    features: [
      'Unlimited products',
      'Unlimited sellers',
      'Full theme customization',
      'Custom domain',
      'White-label solution',
      'Dedicated support',
      'Advanced analytics',
      '100GB storage',
      '1TB bandwidth',
      'Unlimited custom pages',
      'Full API access',
      'Custom integrations',
    ],
    limits: {
      products: -1, // Unlimited
      sellers: -1, // Unlimited
      orders: -1, // Unlimited
      storage: 102400, // 100GB in MB
      bandwidth: 1000, // 1TB in GB
      customPages: -1, // Unlimited
      apiCalls: 1000000,
    },
  },
};

// Mock client configurations for development
export const mockClientConfigs: ClientConfig[] = [
  {
    id: 'client-1',
    slug: 'fashionista',
    subscription: {
      plan: 'professional',
      status: 'active',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-12-31'),
      features: subscriptionPlans.professional.features,
    },
    client: {
      name: 'Sarah Johnson',
      email: 'sarah@fashionista.com',
      phone: '+1-555-0123',
      company: 'Fashionista Boutique',
      address: {
        street: '123 Fashion Ave',
        city: 'New York',
        state: 'NY',
        country: 'USA',
        zipCode: '10001',
      },
    },
    domain: {
      type: 'custom',
      customDomain: 'shop.fashionista.com',
      sslEnabled: true,
    },
    theme: {
      id: 'fashionista-theme',
      name: 'Fashionista Marketplace',
      slug: 'fashionista',
      colors: themeTemplates.find(t => t.id === 'fashion-luxury')!.colors,
      typography: themeTemplates.find(t => t.id === 'fashion-luxury')!.typography,
      spacing: themeTemplates.find(t => t.id === 'fashion-luxury')!.spacing,
      brand: {
        company: {
          name: 'Fashionista',
          tagline: 'Where Style Meets Elegance',
          description: 'Discover the latest fashion trends and luxury items from top designers worldwide.',
          email: 'hello@fashionista.com',
          phone: '+1-555-FASHION',
        },
        address: {
          street: '123 Fashion Ave',
          city: 'New York',
          state: 'NY',
          country: 'USA',
          zipCode: '10001',
        },
        social: {
          instagram: 'https://instagram.com/fashionista',
          facebook: 'https://facebook.com/fashionista',
          twitter: 'https://twitter.com/fashionista',
        },
        seo: {
          title: 'Fashionista - Premium Fashion Marketplace',
          description: 'Discover luxury fashion, designer clothing, and premium accessories from top brands worldwide.',
          keywords: ['fashion', 'luxury', 'designer', 'clothing', 'accessories'],
        },
      },
      assets: {
        logo: {
          primary: '/clients/fashionista/logo-primary.svg',
          icon: '/clients/fashionista/icon.svg',
        },
        favicon: '/clients/fashionista/favicon.ico',
        images: {
          placeholder: '/clients/fashionista/placeholder.jpg',
          hero: '/clients/fashionista/hero.jpg',
        },
      },
      settings: {
        general: {
          currency: { code: 'USD', symbol: '$', position: 'before' },
          language: { default: 'en', supported: ['en'] },
          timezone: 'America/New_York',
          dateFormat: 'MM/DD/YYYY',
        },
        features: {
          multiVendor: true,
          guestCheckout: true,
          wishlist: true,
          reviews: true,
          chat: true,
          notifications: true,
          analytics: true,
          blog: true,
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
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-15'),
      isActive: true,
    },
    limits: subscriptionPlans.professional.limits,
    analytics: {
      googleAnalyticsId: 'GA-FASHIONISTA-123',
      facebookPixelId: 'FB-PIXEL-456',
    },
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
    lastLoginAt: new Date('2024-01-20'),
    isActive: true,
  },
  {
    id: 'client-2',
    slug: 'techgear',
    subscription: {
      plan: 'enterprise',
      status: 'active',
      startDate: new Date('2024-01-01'),
      features: subscriptionPlans.enterprise.features,
    },
    client: {
      name: 'Mike Chen',
      email: 'mike@techgear.com',
      company: 'TechGear Solutions',
    },
    domain: {
      type: 'subdomain',
      subdomain: 'techgear',
      sslEnabled: true,
    },
    theme: {
      id: 'techgear-theme',
      name: 'TechGear Marketplace',
      slug: 'techgear',
      colors: themeTemplates.find(t => t.id === 'electronics-tech')!.colors,
      typography: themeTemplates.find(t => t.id === 'electronics-tech')!.typography,
      spacing: themeTemplates.find(t => t.id === 'electronics-tech')!.spacing,
      brand: {
        company: {
          name: 'TechGear',
          tagline: 'Future Tech Today',
          description: 'Your one-stop shop for the latest electronics, gadgets, and tech accessories.',
          email: 'support@techgear.com',
        },
        seo: {
          title: 'TechGear - Electronics & Technology Marketplace',
          description: 'Shop the latest electronics, smartphones, laptops, and tech gadgets from trusted sellers.',
          keywords: ['electronics', 'technology', 'gadgets', 'smartphones', 'laptops'],
        },
      },
      assets: {
        logo: {
          primary: '/clients/techgear/logo-primary.svg',
          icon: '/clients/techgear/icon.svg',
        },
        favicon: '/clients/techgear/favicon.ico',
        images: {
          placeholder: '/clients/techgear/placeholder.jpg',
        },
      },
      settings: {
        general: {
          currency: { code: 'USD', symbol: '$', position: 'before' },
          language: { default: 'en', supported: ['en'] },
          timezone: 'America/Los_Angeles',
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
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-10'),
      isActive: true,
    },
    limits: subscriptionPlans.enterprise.limits,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-10'),
    isActive: true,
  },
];

// Client Configuration Service
export class ClientConfigService {
  // Get client configuration by slug (subdomain or custom domain)
  static async getClientConfig(slug: string): Promise<ClientConfig | null> {
    // In production, this would query your database
    // For now, we'll use mock data
    return mockClientConfigs.find(config => config.slug === slug) || null;
  }

  // Get client configuration by ID
  static async getClientConfigById(id: string): Promise<ClientConfig | null> {
    return mockClientConfigs.find(config => config.id === id) || null;
  }

  // Create new client configuration
  static async createClientConfig(config: Omit<ClientConfig, 'id' | 'createdAt' | 'updatedAt'>): Promise<ClientConfig> {
    const newConfig: ClientConfig = {
      ...config,
      id: `client-${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // In production, save to database
    mockClientConfigs.push(newConfig);
    
    return newConfig;
  }

  // Update client configuration
  static async updateClientConfig(id: string, updates: Partial<ClientConfig>): Promise<ClientConfig | null> {
    const configIndex = mockClientConfigs.findIndex(config => config.id === id);
    
    if (configIndex === -1) return null;

    mockClientConfigs[configIndex] = {
      ...mockClientConfigs[configIndex],
      ...updates,
      updatedAt: new Date(),
    };

    return mockClientConfigs[configIndex];
  }

  // Check if client has feature access
  static hasFeatureAccess(config: ClientConfig, feature: string): boolean {
    return config.subscription.features.includes(feature);
  }

  // Check if client is within limits
  static isWithinLimits(config: ClientConfig, resource: keyof ClientConfig['limits'], currentUsage: number): boolean {
    const limit = config.limits[resource];
    return limit === -1 || currentUsage < limit; // -1 means unlimited
  }

  // Get subscription plan details
  static getSubscriptionPlan(planName: string) {
    return subscriptionPlans[planName as keyof typeof subscriptionPlans];
  }
}

// Helper function to resolve client from request (for multi-tenant routing)
export function resolveClientFromRequest(request: Request): string | null {
  const url = new URL(request.url);
  const hostname = url.hostname;

  // Check for custom domain
  if (!hostname.includes('marketplace.com')) {
    // This is a custom domain, extract client slug from database lookup
    // For now, return null to use default
    return null;
  }

  // Check for subdomain
  const subdomain = hostname.split('.')[0];
  if (subdomain && subdomain !== 'www' && subdomain !== 'marketplace') {
    return subdomain;
  }

  // Check for path-based routing (e.g., marketplace.com/client-slug)
  const pathSegments = url.pathname.split('/');
  if (pathSegments[1] && pathSegments[1] !== 'api') {
    return pathSegments[1];
  }

  return null;
}

// Environment-specific configuration
export const platformConfig = {
  development: {
    baseUrl: 'http://localhost:3000',
    subdomainPattern: '{slug}.localhost:3000',
  },
  production: {
    baseUrl: 'https://marketplace.com',
    subdomainPattern: '{slug}.marketplace.com',
  },
};
