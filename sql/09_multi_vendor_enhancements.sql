-- ================================
-- MULTI-VENDOR MARKETPLACE ENHANCEMENTS
-- ================================

-- Enhanced Categories with banners and configuration
ALTER TABLE categories ADD COLUMN IF NOT EXISTS banner_image TEXT;
ALTER TABLE categories ADD COLUMN IF NOT EXISTS banner_mobile_image TEXT;
ALTER TABLE categories ADD COLUMN IF NOT EXISTS banner_title TEXT;
ALTER TABLE categories ADD COLUMN IF NOT EXISTS banner_subtitle TEXT;
ALTER TABLE categories ADD COLUMN IF NOT EXISTS banner_cta_text TEXT;
ALTER TABLE categories ADD COLUMN IF NOT EXISTS banner_cta_link TEXT;
ALTER TABLE categories ADD COLUMN IF NOT EXISTS featured_products JSONB DEFAULT '[]'; -- Array of featured product IDs
ALTER TABLE categories ADD COLUMN IF NOT EXISTS seo_keywords TEXT[];
ALTER TABLE categories ADD COLUMN IF NOT EXISTS sort_order INTEGER DEFAULT 0;
ALTER TABLE categories ADD COLUMN IF NOT EXISTS commission_rate DECIMAL(5,2) DEFAULT 0.00; -- Platform commission %

-- Category configuration (flexible settings)
CREATE TABLE IF NOT EXISTS category_configs (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    category_id TEXT NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    config_key TEXT NOT NULL,
    config_value JSONB NOT NULL,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(category_id, config_key)
);

-- Enhanced Seller Profiles for multi-vendor
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS store_name TEXT;
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS store_slug TEXT UNIQUE;
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS store_logo TEXT;
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS store_banner TEXT;
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS store_description TEXT;
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS store_address JSONB;
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS social_links JSONB DEFAULT '{}';
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS business_hours JSONB DEFAULT '{}';
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS shipping_policies TEXT;
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS return_policies TEXT;
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS minimum_order_amount DECIMAL(10,2) DEFAULT 0;
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS free_shipping_threshold DECIMAL(10,2);
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS commission_rate DECIMAL(5,2) DEFAULT 5.00; -- Platform commission %
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS rating DECIMAL(3,2) DEFAULT 0.00;
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS total_sales INTEGER DEFAULT 0;
ALTER TABLE seller_profiles ADD COLUMN IF NOT EXISTS total_revenue DECIMAL(12,2) DEFAULT 0;

-- Seller store configuration
CREATE TABLE IF NOT EXISTS seller_configs (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    seller_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    config_key TEXT NOT NULL,
    config_value JSONB NOT NULL,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(seller_id, config_key)
);

-- Seller subscriptions (for premium seller features)
CREATE TABLE IF NOT EXISTS seller_subscriptions (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    seller_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    plan TEXT NOT NULL CHECK (plan IN ('basic', 'premium', 'enterprise')),
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'cancelled', 'expired', 'suspended')),
    
    -- Limits based on plan
    max_products INTEGER DEFAULT 100,
    max_images_per_product INTEGER DEFAULT 10,
    commission_rate DECIMAL(5,2) DEFAULT 5.00,
    
    -- Features
    features JSONB DEFAULT '{}',
    
    -- Billing
    monthly_fee DECIMAL(10,2) DEFAULT 0,
    stripe_subscription_id TEXT,
    
    started_at TIMESTAMP DEFAULT NOW(),
    ends_at TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Vendor applications (for seller onboarding)
CREATE TABLE IF NOT EXISTS vendor_applications (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Business information
    business_name TEXT NOT NULL,
    business_type TEXT NOT NULL,
    business_registration_number TEXT,
    tax_id TEXT,
    
    -- Contact information
    contact_person TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    website TEXT,
    
    -- Address
    business_address JSONB NOT NULL,
    
    -- Documents
    business_license TEXT, -- File URL
    tax_certificate TEXT, -- File URL
    bank_statement TEXT, -- File URL
    identity_document TEXT, -- File URL
    
    -- Product information
    product_categories TEXT[] DEFAULT '{}',
    estimated_monthly_sales DECIMAL(12,2),
    
    -- Application status
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'under_review', 'approved', 'rejected', 'requires_documents')),
    reviewed_by TEXT REFERENCES users(id),
    reviewed_at TIMESTAMP,
    rejection_reason TEXT,
    
    -- Notes
    admin_notes TEXT,
    applicant_notes TEXT,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Commission tracking
CREATE TABLE IF NOT EXISTS commissions (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    order_id TEXT NOT NULL REFERENCES orders(id),
    seller_id TEXT NOT NULL REFERENCES users(id),
    
    -- Commission details
    order_amount DECIMAL(10,2) NOT NULL,
    commission_rate DECIMAL(5,2) NOT NULL,
    commission_amount DECIMAL(10,2) NOT NULL,
    platform_fee DECIMAL(10,2) DEFAULT 0,
    seller_earnings DECIMAL(10,2) NOT NULL,
    
    -- Status
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'paid', 'disputed')),
    
    -- Payment details
    paid_at TIMESTAMP,
    payment_method TEXT,
    payment_reference TEXT,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Seller payouts
CREATE TABLE IF NOT EXISTS seller_payouts (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    seller_id TEXT NOT NULL REFERENCES users(id),
    
    -- Payout details
    amount DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'USD',
    
    -- Period covered
    period_start TIMESTAMP NOT NULL,
    period_end TIMESTAMP NOT NULL,
    
    -- Commission IDs included in this payout
    commission_ids TEXT[] DEFAULT '{}',
    
    -- Status
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'completed', 'failed', 'cancelled')),
    
    -- Payment details
    payment_method TEXT, -- stripe, paypal, bank_transfer
    payment_reference TEXT,
    processed_at TIMESTAMP,
    
    -- Failure details
    failure_reason TEXT,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Seller performance metrics
CREATE TABLE IF NOT EXISTS seller_metrics (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    seller_id TEXT NOT NULL REFERENCES users(id),
    
    -- Time period
    period_start TIMESTAMP NOT NULL,
    period_end TIMESTAMP NOT NULL,
    period_type TEXT NOT NULL CHECK (period_type IN ('daily', 'weekly', 'monthly', 'yearly')),
    
    -- Sales metrics
    total_orders INTEGER DEFAULT 0,
    total_revenue DECIMAL(12,2) DEFAULT 0,
    total_commission DECIMAL(12,2) DEFAULT 0,
    average_order_value DECIMAL(10,2) DEFAULT 0,
    
    -- Product metrics
    products_sold INTEGER DEFAULT 0,
    top_selling_product_id TEXT REFERENCES products(id),
    
    -- Customer metrics
    unique_customers INTEGER DEFAULT 0,
    repeat_customers INTEGER DEFAULT 0,
    customer_satisfaction DECIMAL(3,2) DEFAULT 0,
    
    -- Performance metrics
    order_fulfillment_rate DECIMAL(5,2) DEFAULT 0, -- % of orders fulfilled on time
    response_time_hours DECIMAL(8,2) DEFAULT 0, -- Average response time to customer queries
    return_rate DECIMAL(5,2) DEFAULT 0, -- % of orders returned
    
    created_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(seller_id, period_start, period_type)
);

-- Platform configuration (global settings)
CREATE TABLE IF NOT EXISTS platform_configs (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    config_key TEXT UNIQUE NOT NULL,
    config_value JSONB NOT NULL,
    description TEXT,
    is_public BOOLEAN DEFAULT false, -- Can be accessed by frontend
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert default platform configurations
INSERT INTO platform_configs (config_key, config_value, description, is_public) VALUES
('site_name', '"Go Shop Marketplace"', 'Site name displayed in header and emails', true),
('site_tagline', '"Your Happy Marketplace"', 'Site tagline', true),
('site_logo', '"/images/logo.png"', 'Main site logo URL', true),
('site_favicon', '"/favicon.ico"', 'Site favicon URL', true),
('primary_color', '"#F59E0B"', 'Primary brand color', true),
('secondary_color', '"#10B981"', 'Secondary brand color', true),
('default_commission_rate', '5.00', 'Default commission rate for new sellers (%)', false),
('min_payout_amount', '50.00', 'Minimum amount for seller payouts', false),
('payout_schedule', '"weekly"', 'Payout schedule (daily, weekly, monthly)', false),
('max_products_per_seller', '1000', 'Maximum products per seller', false),
('require_seller_approval', 'true', 'Require admin approval for new sellers', false),
('allow_guest_checkout', 'true', 'Allow checkout without registration', true),
('default_shipping_cost', '9.99', 'Default shipping cost', true),
('free_shipping_threshold', '75.00', 'Free shipping threshold', true),
('tax_rate', '8.25', 'Default tax rate (%)', false),
('currency', '"USD"', 'Default currency', true),
('timezone', '"America/New_York"', 'Default timezone', false)
ON CONFLICT (config_key) DO NOTHING;

-- Category banners and featured content
CREATE TABLE IF NOT EXISTS category_banners (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    category_id TEXT NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    
    -- Banner details
    title TEXT NOT NULL,
    subtitle TEXT,
    description TEXT,
    
    -- Images
    desktop_image TEXT NOT NULL,
    mobile_image TEXT,
    background_color TEXT DEFAULT '#F3F4F6',
    text_color TEXT DEFAULT '#1F2937',
    
    -- Call to action
    cta_text TEXT,
    cta_link TEXT,
    cta_color TEXT DEFAULT '#F59E0B',
    
    -- Positioning
    position INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    
    -- Scheduling
    start_date TIMESTAMP,
    end_date TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Featured collections (curated product groups)
CREATE TABLE IF NOT EXISTS featured_collections (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    
    -- Collection details
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    image TEXT,
    
    -- Display settings
    is_active BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    sort_order INTEGER DEFAULT 0,
    
    -- SEO
    meta_title TEXT,
    meta_description TEXT,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Products in featured collections
CREATE TABLE IF NOT EXISTS collection_products (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    collection_id TEXT NOT NULL REFERENCES featured_collections(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    position INTEGER DEFAULT 0,
    
    created_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(collection_id, product_id)
);

-- Seller followers (customers can follow sellers)
CREATE TABLE IF NOT EXISTS seller_followers (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    seller_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    customer_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    created_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(seller_id, customer_id)
);

-- Seller announcements
CREATE TABLE IF NOT EXISTS seller_announcements (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    seller_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    type TEXT DEFAULT 'general' CHECK (type IN ('general', 'promotion', 'policy_update', 'new_product')),
    
    is_active BOOLEAN DEFAULT true,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_category_configs_category_id ON category_configs(category_id);
CREATE INDEX IF NOT EXISTS idx_seller_configs_seller_id ON seller_configs(seller_id);
CREATE INDEX IF NOT EXISTS idx_seller_subscriptions_seller_id ON seller_subscriptions(seller_id);
CREATE INDEX IF NOT EXISTS idx_vendor_applications_status ON vendor_applications(status);
CREATE INDEX IF NOT EXISTS idx_commissions_seller_id ON commissions(seller_id);
CREATE INDEX IF NOT EXISTS idx_commissions_order_id ON commissions(order_id);
CREATE INDEX IF NOT EXISTS idx_commissions_status ON commissions(status);
CREATE INDEX IF NOT EXISTS idx_seller_payouts_seller_id ON seller_payouts(seller_id);
CREATE INDEX IF NOT EXISTS idx_seller_payouts_status ON seller_payouts(status);
CREATE INDEX IF NOT EXISTS idx_seller_metrics_seller_id ON seller_metrics(seller_id);
CREATE INDEX IF NOT EXISTS idx_seller_metrics_period ON seller_metrics(period_start, period_end);
CREATE INDEX IF NOT EXISTS idx_platform_configs_public ON platform_configs(is_public);
CREATE INDEX IF NOT EXISTS idx_category_banners_category_id ON category_banners(category_id);
CREATE INDEX IF NOT EXISTS idx_category_banners_active ON category_banners(is_active);
CREATE INDEX IF NOT EXISTS idx_collection_products_collection_id ON collection_products(collection_id);
CREATE INDEX IF NOT EXISTS idx_collection_products_product_id ON collection_products(product_id);
CREATE INDEX IF NOT EXISTS idx_seller_followers_seller_id ON seller_followers(seller_id);
CREATE INDEX IF NOT EXISTS idx_seller_followers_customer_id ON seller_followers(customer_id);
CREATE INDEX IF NOT EXISTS idx_seller_announcements_seller_id ON seller_announcements(seller_id);

-- Update seller profiles with store slugs for existing data
UPDATE seller_profiles 
SET store_slug = LOWER(REGEXP_REPLACE(business_name, '[^a-zA-Z0-9]+', '-', 'g'))
WHERE store_slug IS NULL AND business_name IS NOT NULL;
