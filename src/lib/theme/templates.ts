import { ThemeTemplate, ThemeColors, ThemeTypography, ThemeSpacing } from './types';

// Pre-built Theme Templates for Different Industries

const createBaseTypography = (): ThemeTypography => ({
  fontFamily: {
    primary: 'Inter, system-ui, sans-serif',
    secondary: 'Inter, system-ui, sans-serif',
    mono: 'JetBrains Mono, Consolas, monospace',
  },
  fontSize: {
    xs: '0.75rem',
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
    xl: '1.25rem',
    '2xl': '1.5rem',
    '3xl': '1.875rem',
    '4xl': '2.25rem',
    '5xl': '3rem',
    '6xl': '3.75rem',
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
  letterSpacing: {
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
  },
});

const createBaseSpacing = (): ThemeSpacing => ({
  borderRadius: {
    none: '0px',
    sm: '0.125rem',
    base: '0.25rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    '2xl': '1rem',
    '3xl': '1.5rem',
    full: '9999px',
  },
  spacing: {
    0: '0px',
    1: '0.25rem',
    2: '0.5rem',
    3: '0.75rem',
    4: '1rem',
    5: '1.25rem',
    6: '1.5rem',
    8: '2rem',
    10: '2.5rem',
    12: '3rem',
    16: '4rem',
    20: '5rem',
    24: '6rem',
    32: '8rem',
    40: '10rem',
    48: '12rem',
    56: '14rem',
    64: '16rem',
  },
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    base: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
    '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
    inner: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
  },
});

// 1. E-Commerce General Theme (Current Go Shop Style)
const ecommerceGeneralColors: ThemeColors = {
  primary: {
    50: '#fefce8',
    100: '#fef9c3',
    200: '#fef08a',
    300: '#fde047',
    400: '#facc15',
    500: '#eab308', // Main brand color
    600: '#ca8a04',
    700: '#a16207',
    800: '#854d0e',
    900: '#713f12',
  },
  secondary: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  accent: {
    50: '#fdf2f8',
    100: '#fce7f3',
    200: '#fbcfe8',
    300: '#f9a8d4',
    400: '#f472b6',
    500: '#ec4899',
    600: '#db2777',
    700: '#be185d',
    800: '#9d174d',
    900: '#831843',
  },
  neutral: {
    50: '#fafaf9',
    100: '#f5f5f4',
    200: '#e7e5e4',
    300: '#d6d3d1',
    400: '#a8a29e',
    500: '#78716c',
    600: '#57534e',
    700: '#44403c',
    800: '#292524',
    900: '#1c1917',
  },
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  background: {
    primary: '#ffffff',
    secondary: '#f8fafc',
    tertiary: '#f1f5f9',
  },
  text: {
    primary: '#1f2937',
    secondary: '#6b7280',
    tertiary: '#9ca3af',
    inverse: '#ffffff',
  },
};

// 2. Fashion/Luxury Theme
const fashionLuxuryColors: ThemeColors = {
  primary: {
    50: '#fdf2f8',
    100: '#fce7f3',
    200: '#fbcfe8',
    300: '#f9a8d4',
    400: '#f472b6',
    500: '#ec4899', // Main brand color - Pink
    600: '#db2777',
    700: '#be185d',
    800: '#9d174d',
    900: '#831843',
  },
  secondary: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
  accent: {
    50: '#fef7ff',
    100: '#fdeeff',
    200: '#fbd5ff',
    300: '#f8b4ff',
    400: '#f284ff',
    500: '#e854ff',
    600: '#d126ff',
    700: '#b008e6',
    800: '#8f0bb8',
    900: '#750e96',
  },
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },
  success: '#059669',
  warning: '#d97706',
  error: '#dc2626',
  info: '#2563eb',
  background: {
    primary: '#ffffff',
    secondary: '#fafafa',
    tertiary: '#f5f5f5',
  },
  text: {
    primary: '#111827',
    secondary: '#4b5563',
    tertiary: '#9ca3af',
    inverse: '#ffffff',
  },
};

// 3. Electronics/Tech Theme
const electronicsTechColors: ThemeColors = {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6', // Main brand color - Blue
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },
  secondary: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  accent: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  neutral: {
    50: '#fafafa',
    100: '#f4f4f5',
    200: '#e4e4e7',
    300: '#d4d4d8',
    400: '#a1a1aa',
    500: '#71717a',
    600: '#52525b',
    700: '#3f3f46',
    800: '#27272a',
    900: '#18181b',
  },
  success: '#22c55e',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#06b6d4',
  background: {
    primary: '#ffffff',
    secondary: '#f8fafc',
    tertiary: '#f1f5f9',
  },
  text: {
    primary: '#0f172a',
    secondary: '#475569',
    tertiary: '#94a3b8',
    inverse: '#ffffff',
  },
};

// 4. Food & Restaurant Theme
const foodRestaurantColors: ThemeColors = {
  primary: {
    50: '#fff7ed',
    100: '#ffedd5',
    200: '#fed7aa',
    300: '#fdba74',
    400: '#fb923c',
    500: '#f97316', // Main brand color - Orange
    600: '#ea580c',
    700: '#c2410c',
    800: '#9a3412',
    900: '#7c2d12',
  },
  secondary: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  accent: {
    50: '#fefce8',
    100: '#fef9c3',
    200: '#fef08a',
    300: '#fde047',
    400: '#facc15',
    500: '#eab308',
    600: '#ca8a04',
    700: '#a16207',
    800: '#854d0e',
    900: '#713f12',
  },
  neutral: {
    50: '#fafaf9',
    100: '#f5f5f4',
    200: '#e7e5e4',
    300: '#d6d3d1',
    400: '#a8a29e',
    500: '#78716c',
    600: '#57534e',
    700: '#44403c',
    800: '#292524',
    900: '#1c1917',
  },
  success: '#059669',
  warning: '#d97706',
  error: '#dc2626',
  info: '#0891b2',
  background: {
    primary: '#ffffff',
    secondary: '#fafaf9',
    tertiary: '#f5f5f4',
  },
  text: {
    primary: '#1c1917',
    secondary: '#57534e',
    tertiary: '#a8a29e',
    inverse: '#ffffff',
  },
};

// 5. Health & Wellness Theme
const healthWellnessColors: ThemeColors = {
  primary: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e', // Main brand color - Green
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  secondary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  accent: {
    50: '#ecfdf5',
    100: '#d1fae5',
    200: '#a7f3d0',
    300: '#6ee7b7',
    400: '#34d399',
    500: '#10b981',
    600: '#059669',
    700: '#047857',
    800: '#065f46',
    900: '#064e3b',
  },
  neutral: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#3b82f6',
  background: {
    primary: '#ffffff',
    secondary: '#f9fafb',
    tertiary: '#f3f4f6',
  },
  text: {
    primary: '#111827',
    secondary: '#4b5563',
    tertiary: '#9ca3af',
    inverse: '#ffffff',
  },
};

// Export Theme Templates
export const themeTemplates: ThemeTemplate[] = [
  {
    id: 'ecommerce-general',
    name: 'E-Commerce General',
    description: 'Perfect for general marketplaces, multi-category stores, and versatile e-commerce platforms',
    category: 'ecommerce',
    preview: '/themes/previews/ecommerce-general.jpg',
    colors: ecommerceGeneralColors,
    typography: createBaseTypography(),
    spacing: createBaseSpacing(),
    demoUrl: 'https://demo.marketplace.com/ecommerce-general',
  },
  {
    id: 'fashion-luxury',
    name: 'Fashion & Luxury',
    description: 'Elegant design for fashion brands, luxury goods, and premium lifestyle products',
    category: 'fashion',
    preview: '/themes/previews/fashion-luxury.jpg',
    colors: fashionLuxuryColors,
    typography: {
      ...createBaseTypography(),
      fontFamily: {
        primary: 'Playfair Display, serif',
        secondary: 'Inter, sans-serif',
        mono: 'JetBrains Mono, monospace',
      },
    },
    spacing: {
      ...createBaseSpacing(),
      borderRadius: {
        ...createBaseSpacing().borderRadius,
        base: '0.125rem', // More angular for luxury feel
        md: '0.25rem',
        lg: '0.375rem',
      },
    },
    demoUrl: 'https://demo.marketplace.com/fashion-luxury',
  },
  {
    id: 'electronics-tech',
    name: 'Electronics & Tech',
    description: 'Modern, clean design perfect for electronics, gadgets, and technology products',
    category: 'electronics',
    preview: '/themes/previews/electronics-tech.jpg',
    colors: electronicsTechColors,
    typography: {
      ...createBaseTypography(),
      fontFamily: {
        primary: 'Roboto, system-ui, sans-serif',
        secondary: 'Roboto, system-ui, sans-serif',
        mono: 'Fira Code, monospace',
      },
    },
    spacing: createBaseSpacing(),
    demoUrl: 'https://demo.marketplace.com/electronics-tech',
  },
  {
    id: 'food-restaurant',
    name: 'Food & Restaurant',
    description: 'Warm, inviting design for restaurants, food delivery, and culinary marketplaces',
    category: 'food',
    preview: '/themes/previews/food-restaurant.jpg',
    colors: foodRestaurantColors,
    typography: {
      ...createBaseTypography(),
      fontFamily: {
        primary: 'Poppins, system-ui, sans-serif',
        secondary: 'Inter, system-ui, sans-serif',
        mono: 'JetBrains Mono, monospace',
      },
    },
    spacing: {
      ...createBaseSpacing(),
      borderRadius: {
        ...createBaseSpacing().borderRadius,
        base: '0.5rem', // More rounded for friendly feel
        md: '0.75rem',
        lg: '1rem',
        xl: '1.25rem',
      },
    },
    demoUrl: 'https://demo.marketplace.com/food-restaurant',
  },
  {
    id: 'health-wellness',
    name: 'Health & Wellness',
    description: 'Clean, trustworthy design for healthcare, wellness products, and medical services',
    category: 'services',
    preview: '/themes/previews/health-wellness.jpg',
    colors: healthWellnessColors,
    typography: {
      ...createBaseTypography(),
      fontFamily: {
        primary: 'Source Sans Pro, system-ui, sans-serif',
        secondary: 'Inter, system-ui, sans-serif',
        mono: 'JetBrains Mono, monospace',
      },
    },
    spacing: createBaseSpacing(),
    demoUrl: 'https://demo.marketplace.com/health-wellness',
  },
];

// Helper function to get theme template by ID
export const getThemeTemplate = (id: string): ThemeTemplate | undefined => {
  return themeTemplates.find(template => template.id === id);
};

// Helper function to get theme templates by category
export const getThemeTemplatesByCategory = (category: string): ThemeTemplate[] => {
  return themeTemplates.filter(template => template.category === category);
};

// Default theme configuration
export const defaultTheme = themeTemplates[0]; // E-Commerce General
