# 🗄️ **Multi-Vendor Marketplace Database Schema**

## 📋 **Overview**
Complete database schema for a **multi-vendor marketplace** with **white-label SaaS** capabilities, **category banners**, **seller management**, and **comprehensive configuration system**.

## 🏗️ **Database Structure**

### **🔐 1. Authentication & User Management**
**File:** `01_auth_tables.sql`

| Table | Purpose | Key Features |
|-------|---------|--------------|
| `users` | Main user accounts | Roles: Customer, Seller, Admin, Super Admin |
| `accounts` | NextAuth.js OAuth accounts | Social login support |
| `sessions` | User sessions | NextAuth.js session management |
| `verification_tokens` | Email verification | NextAuth.js verification |
| `addresses` | User addresses | Shipping/billing addresses |
| `seller_profiles` | Seller information | Business details, verification status |

### **🛍️ 2. Product Catalog System**
**File:** `02_product_tables.sql`

| Table | Purpose | Key Features |
|-------|---------|--------------|
| `categories` | Product categories | Hierarchical structure, SEO, banners |
| `brands` | Product brands | Brand management and filtering |
| `products` | Main products | Pricing, inventory, SEO, seller association |
| `product_images` | Product images | Multiple images with positioning |
| `product_variants` | Product variants | Size, color, price variations |
| `product_attributes` | Flexible attributes | Key-value pairs for specifications |

### **🛒 3. Shopping Cart & Wishlist**
**File:** `03_cart_wishlist_tables.sql`

| Table | Purpose | Key Features |
|-------|---------|--------------|
| `cart_items` | Shopping cart | Persistent cart with variants |
| `wishlist_items` | User wishlists | Save for later functionality |
| `recently_viewed` | View history | Recommendation engine data |
| `product_comparisons` | Product comparison | Compare similar products |

### **📦 4. Order Management**
**File:** `04_order_tables.sql`

| Table | Purpose | Key Features |
|-------|---------|--------------|
| `orders` | Customer orders | Status tracking, payment info |
| `order_items` | Order line items | Historical pricing, variants |
| `payments` | Payment records | Multiple payments per order |
| `order_status_history` | Status tracking | Audit trail for order changes |
| `refunds` | Refund management | Partial/full refunds |

### **⭐ 5. Reviews & Ratings**
**File:** `05_review_tables.sql`

| Table | Purpose | Key Features |
|-------|---------|--------------|
| `reviews` | Product reviews | Ratings, verification, moderation |
| `review_images` | Review photos | Customer uploaded images |
| `review_votes` | Helpfulness votes | Community moderation |
| `seller_reviews` | Seller ratings | Separate seller feedback |
| `review_responses` | Seller responses | Seller can respond to reviews |

### **📊 6. Search & Analytics**
**File:** `06_search_analytics_tables.sql`

| Table | Purpose | Key Features |
|-------|---------|--------------|
| `search_queries` | Search tracking | Query analytics and optimization |
| `product_views` | View analytics | Product performance tracking |
| `category_views` | Category analytics | Category performance |
| `popular_searches` | Trending searches | Popular search suggestions |
| `product_stats` | Product metrics | Auto-updated statistics |
| `user_sessions` | Session tracking | User behavior analytics |
| `experiments` | A/B testing | Experiment management |
| `user_experiments` | User assignments | A/B test assignments |

### **🏢 7. Multi-Tenant SaaS**
**File:** `07_saas_tables.sql`

| Table | Purpose | Key Features |
|-------|---------|--------------|
| `tenants` | SaaS tenants | White-label marketplace instances |
| `tenant_users` | Tenant membership | Multi-tenant user management |
| `tenant_subscriptions` | Subscription history | Billing and plan management |
| `tenant_usage` | Usage tracking | Resource usage monitoring |
| `tenant_domains` | Custom domains | Domain management and SSL |
| `tenant_themes` | Theme customization | White-label branding |
| `tenant_integrations` | Third-party integrations | External service connections |

### **🏪 8. Multi-Vendor Enhancements**
**File:** `09_multi_vendor_enhancements.sql`

| Table | Purpose | Key Features |
|-------|---------|--------------|
| `category_configs` | Category settings | Flexible category configuration |
| `seller_configs` | Seller settings | Store customization options |
| `seller_subscriptions` | Seller plans | Premium seller features |
| `vendor_applications` | Seller onboarding | Application and approval process |
| `commissions` | Commission tracking | Platform fee management |
| `seller_payouts` | Payout management | Automated seller payments |
| `seller_metrics` | Performance tracking | Seller analytics and KPIs |
| `platform_configs` | Global settings | System-wide configuration |
| `category_banners` | Category banners | Promotional banners per category |
| `featured_collections` | Curated collections | Editorial product groupings |
| `collection_products` | Collection items | Products in collections |
| `seller_followers` | Seller following | Customer-seller relationships |
| `seller_announcements` | Seller updates | Store announcements |

## 🎯 **Key Multi-Vendor Features**

### **🏪 Enhanced Seller Management**
- **Store Profiles**: Custom store names, logos, banners
- **Store Configuration**: Themes, shipping policies, business hours
- **Seller Subscriptions**: Basic, Premium, Enterprise plans
- **Commission Management**: Flexible commission rates per seller/category
- **Performance Metrics**: Sales analytics, customer satisfaction
- **Payout System**: Automated seller payments

### **🎨 Category Customization**
- **Category Banners**: Desktop/mobile banner images
- **Banner Content**: Titles, subtitles, CTAs
- **Category Configuration**: Flexible settings per category
- **SEO Optimization**: Meta tags, keywords per category
- **Commission Rates**: Different rates per category

### **📊 Platform Configuration**
- **Global Settings**: Site name, logo, colors, policies
- **Feature Flags**: Enable/disable features per tenant
- **Commission Management**: Platform-wide commission settings
- **Payout Configuration**: Automated payout schedules

### **🎯 Featured Collections**
- **Curated Collections**: Best sellers, new arrivals, deals
- **Editorial Control**: Manually curated product groups
- **SEO Friendly**: Collection pages with meta tags
- **Flexible Display**: Featured/non-featured collections

## 🚀 **Sample Data Included**

### **👥 Users & Sellers**
- **Admin**: `admin@marketplace.com` / `admin123`
- **4 Sellers**: Tech World, Style Central, Cozy Home, Active Life
- **2 Customers**: Test customer accounts

### **🛍️ Products & Categories**
- **4 Categories**: Electronics, Fashion, Home & Garden, Sports
- **8 Sample Products**: With images, variants, reviews
- **6 Brands**: SoundTech, WatchTech, BrewMaster, etc.

### **🎨 Banners & Collections**
- **Category Banners**: Promotional banners for each category
- **4 Collections**: Best Sellers, New Arrivals, Daily Deals, Premium
- **Store Customization**: Each seller has unique store theme

### **📊 Analytics Data**
- **Seller Metrics**: Monthly performance data
- **Product Stats**: View counts, ratings, sales
- **Popular Searches**: Trending search terms

## 🔧 **Setup Instructions**

### **1. Run Database Setup**
```powershell
# Navigate to project
cd c:\Extra\GoDigitalGlobal\marketplace

# Run setup script
.\setup-database.ps1
```

### **2. Verify Installation**
```sql
-- Check table count
SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public';

-- Check sample data
SELECT COUNT(*) FROM products;
SELECT COUNT(*) FROM seller_profiles;
SELECT COUNT(*) FROM category_banners;
```

### **3. Test Multi-Vendor Features**
- **Seller Stores**: Visit `/sellers/tech-world`
- **Category Banners**: Check category pages
- **Collections**: Browse featured collections
- **Admin Panel**: Manage sellers and commissions

## 📈 **Business Features**

### **💰 Revenue Streams**
- **Commission-based**: Percentage of each sale
- **Seller Subscriptions**: Premium seller features
- **SaaS Subscriptions**: White-label marketplace licensing
- **Featured Listings**: Premium product placement

### **🎯 Seller Tools**
- **Store Customization**: Themes, banners, policies
- **Analytics Dashboard**: Sales, customers, performance
- **Bulk Operations**: Product management tools
- **Marketing Tools**: Announcements, promotions

### **👑 Admin Features**
- **Seller Management**: Approval, verification, metrics
- **Commission Control**: Flexible rate management
- **Content Management**: Banners, collections, featured products
- **Analytics**: Platform-wide performance tracking

## 🔮 **Scalability Features**

### **🏢 Multi-Tenant Ready**
- **Tenant Isolation**: Data separation per client
- **Custom Domains**: White-label domain support
- **Theme System**: Per-tenant customization
- **Feature Flags**: Enable/disable features per tenant

### **📊 Performance Optimized**
- **Indexed Queries**: Optimized for common operations
- **Materialized Views**: Pre-computed analytics
- **Caching Strategy**: Redis-ready architecture
- **Search Optimization**: Full-text search capabilities

This database schema provides a **complete foundation** for a **multi-vendor marketplace** with **white-label SaaS** capabilities, ready to scale from MVP to enterprise-level platform! 🚀
