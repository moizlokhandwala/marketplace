// Theme Configuration Types for Multi-Tenant Marketplace Platform

export interface ThemeColors {
  // Primary Brand Colors
  primary: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string; // Main brand color
    600: string;
    700: string;
    800: string;
    900: string;
  };
  
  // Secondary Colors
  secondary: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  };
  
  // Accent Colors
  accent: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  };
  
  // Neutral Colors
  neutral: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  };
  
  // Status Colors
  success: string;
  warning: string;
  error: string;
  info: string;
  
  // Background Colors
  background: {
    primary: string;
    secondary: string;
    tertiary: string;
  };
  
  // Text Colors
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
  };
}

export interface ThemeTypography {
  fontFamily: {
    primary: string;
    secondary: string;
    mono: string;
  };
  
  fontSize: {
    xs: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
    '4xl': string;
    '5xl': string;
    '6xl': string;
  };
  
  fontWeight: {
    light: number;
    normal: number;
    medium: number;
    semibold: number;
    bold: number;
    extrabold: number;
  };
  
  lineHeight: {
    tight: number;
    normal: number;
    relaxed: number;
  };
  
  letterSpacing: {
    tight: string;
    normal: string;
    wide: string;
  };
}

export interface ThemeSpacing {
  borderRadius: {
    none: string;
    sm: string;
    base: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
    full: string;
  };
  
  spacing: {
    0: string;
    1: string;
    2: string;
    3: string;
    4: string;
    5: string;
    6: string;
    8: string;
    10: string;
    12: string;
    16: string;
    20: string;
    24: string;
    32: string;
    40: string;
    48: string;
    56: string;
    64: string;
  };
  
  shadows: {
    sm: string;
    base: string;
    md: string;
    lg: string;
    xl: string;
    '2xl': string;
    inner: string;
  };
}

export interface BrandAssets {
  logo: {
    primary: string; // Main logo URL
    secondary?: string; // Alternative logo URL
    icon: string; // Favicon/icon URL
    white?: string; // White version for dark backgrounds
    dark?: string; // Dark version for light backgrounds
  };
  
  favicon: string;
  
  images: {
    hero?: string;
    placeholder: string;
    errorPage?: string;
    emptyState?: string;
  };
  
  // Social Media Assets
  social?: {
    ogImage?: string; // Open Graph image
    twitterCard?: string;
  };
}

export interface BrandIdentity {
  // Company Information
  company: {
    name: string;
    tagline: string;
    description: string;
    website?: string;
    email: string;
    phone?: string;
  };
  
  // Address Information
  address?: {
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
  
  // Social Media Links
  social?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
    tiktok?: string;
  };
  
  // Legal Information
  legal?: {
    termsUrl?: string;
    privacyUrl?: string;
    cookieUrl?: string;
    copyrightText?: string;
  };
  
  // SEO Information
  seo: {
    title: string;
    description: string;
    keywords: string[];
    author?: string;
  };
}

export interface MarketplaceSettings {
  // General Settings
  general: {
    currency: {
      code: string; // USD, EUR, AED, etc.
      symbol: string; // $, €, د.إ, etc.
      position: 'before' | 'after'; // Symbol position
    };
    
    language: {
      default: string; // en, ar, fr, etc.
      supported: string[];
      rtl?: boolean; // Right-to-left support
    };
    
    timezone: string; // UTC, Asia/Dubai, etc.
    
    dateFormat: string; // MM/DD/YYYY, DD/MM/YYYY, etc.
  };
  
  // Feature Toggles
  features: {
    multiVendor: boolean;
    guestCheckout: boolean;
    wishlist: boolean;
    reviews: boolean;
    chat: boolean;
    notifications: boolean;
    analytics: boolean;
    blog: boolean;
    coupons: boolean;
    subscriptions: boolean;
  };
  
  // Payment Settings
  payments: {
    methods: ('stripe' | 'paypal' | 'razorpay' | 'square' | 'cash')[];
    currency: string;
    taxIncluded: boolean;
    shippingRequired: boolean;
  };
  
  // Shipping Settings
  shipping?: {
    zones: Array<{
      name: string;
      countries: string[];
      methods: Array<{
        name: string;
        cost: number;
        estimatedDays: string;
      }>;
    }>;
  };
}

export interface ClientTheme {
  id: string;
  name: string;
  slug: string; // URL-friendly identifier
  
  // Theme Configuration
  colors: ThemeColors;
  typography: ThemeTypography;
  spacing: ThemeSpacing;
  
  // Brand Assets & Identity
  brand: BrandIdentity;
  assets: BrandAssets;
  
  // Marketplace Settings
  settings: MarketplaceSettings;
  
  // Custom CSS (Advanced)
  customCSS?: string;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  
  // Subscription Information
  subscription?: {
    plan: 'starter' | 'professional' | 'enterprise';
    status: 'active' | 'inactive' | 'suspended';
    expiresAt?: Date;
  };
}

// Pre-built Theme Templates
export interface ThemeTemplate {
  id: string;
  name: string;
  description: string;
  category: 'ecommerce' | 'fashion' | 'electronics' | 'food' | 'services' | 'general';
  preview: string; // Preview image URL
  colors: ThemeColors;
  typography: ThemeTypography;
  spacing: ThemeSpacing;
  demoUrl?: string;
}

// Theme Customization Options
export interface ThemeCustomization {
  layout: {
    headerStyle: 'classic' | 'modern' | 'minimal';
    footerStyle: 'simple' | 'detailed' | 'minimal';
    productGridStyle: 'grid' | 'list' | 'masonry';
    categoryStyle: 'cards' | 'tiles' | 'list';
  };
  
  components: {
    buttons: 'rounded' | 'square' | 'pill';
    cards: 'flat' | 'elevated' | 'outlined';
    inputs: 'outlined' | 'filled' | 'underlined';
  };
  
  animations: {
    enabled: boolean;
    speed: 'slow' | 'normal' | 'fast';
    effects: ('fade' | 'slide' | 'zoom' | 'bounce')[];
  };
}
