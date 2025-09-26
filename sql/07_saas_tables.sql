-- ================================
-- MULTI-TENANT SAAS SYSTEM
-- ================================

-- Tenants (for white-label SaaS)
CREATE TABLE IF NOT EXISTS tenants (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    
    -- Basic info
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL, -- subdomain
    domain TEXT UNIQUE, -- custom domain
    
    -- Contact info
    email TEXT NOT NULL,
    phone TEXT,
    
    -- Subscription info
    plan TEXT DEFAULT 'starter' CHECK (plan IN ('starter', 'professional', 'enterprise', 'custom')),
    status TEXT DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'cancelled', 'trial')),
    
    -- Billing
    stripe_customer_id TEXT,
    subscription_id TEXT,
    trial_ends_at TIMESTAMP,
    subscription_ends_at TIMESTAMP,
    
    -- Limits
    max_products INTEGER DEFAULT 100,
    max_orders INTEGER DEFAULT 1000,
    max_storage_mb INTEGER DEFAULT 1000, -- 1GB
    max_users INTEGER DEFAULT 10,
    
    -- Features
    features JSONB DEFAULT '{}', -- Feature flags
    
    -- Branding
    logo TEXT,
    favicon TEXT,
    primary_color TEXT DEFAULT '#3B82F6',
    secondary_color TEXT DEFAULT '#10B981',
    
    -- Settings
    settings JSONB DEFAULT '{}',
    
    -- Status
    is_active BOOLEAN DEFAULT true,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Tenant users (many-to-many relationship)
CREATE TABLE IF NOT EXISTS tenant_users (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    role TEXT DEFAULT 'member' CHECK (role IN ('owner', 'admin', 'manager', 'member')),
    permissions JSONB DEFAULT '[]', -- Array of permissions
    
    is_active BOOLEAN DEFAULT true,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(tenant_id, user_id)
);

-- Tenant subscriptions history
CREATE TABLE IF NOT EXISTS tenant_subscriptions (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    
    plan TEXT NOT NULL,
    status TEXT NOT NULL,
    
    -- Stripe info
    stripe_subscription_id TEXT,
    stripe_price_id TEXT,
    
    -- Billing
    amount DECIMAL(10,2),
    currency TEXT DEFAULT 'USD',
    interval_type TEXT, -- month, year
    
    started_at TIMESTAMP NOT NULL,
    ended_at TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT NOW()
);

-- Tenant usage tracking
CREATE TABLE IF NOT EXISTS tenant_usage (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    
    -- Usage metrics
    product_count INTEGER DEFAULT 0,
    order_count INTEGER DEFAULT 0,
    user_count INTEGER DEFAULT 0,
    storage_used_mb INTEGER DEFAULT 0,
    
    -- API usage
    api_calls INTEGER DEFAULT 0,
    bandwidth_mb INTEGER DEFAULT 0,
    
    -- Period
    period_start TIMESTAMP NOT NULL,
    period_end TIMESTAMP NOT NULL,
    
    created_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(tenant_id, period_start)
);

-- Tenant domains (for custom domains)
CREATE TABLE IF NOT EXISTS tenant_domains (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    
    domain TEXT UNIQUE NOT NULL,
    is_primary BOOLEAN DEFAULT false,
    is_verified BOOLEAN DEFAULT false,
    
    -- SSL certificate info
    ssl_status TEXT DEFAULT 'pending' CHECK (ssl_status IN ('pending', 'active', 'failed')),
    ssl_expires_at TIMESTAMP,
    
    verified_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Tenant themes (for white-label customization)
CREATE TABLE IF NOT EXISTS tenant_themes (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    
    name TEXT NOT NULL,
    is_active BOOLEAN DEFAULT false,
    
    -- Theme configuration
    colors JSONB DEFAULT '{}', -- Color scheme
    fonts JSONB DEFAULT '{}', -- Font settings
    layout JSONB DEFAULT '{}', -- Layout configuration
    components JSONB DEFAULT '{}', -- Component styles
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Tenant integrations (third-party services)
CREATE TABLE IF NOT EXISTS tenant_integrations (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    tenant_id TEXT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    
    service TEXT NOT NULL, -- stripe, mailchimp, google_analytics, etc.
    is_active BOOLEAN DEFAULT true,
    
    -- Configuration (encrypted)
    config JSONB DEFAULT '{}',
    
    -- Status
    last_sync_at TIMESTAMP,
    sync_status TEXT DEFAULT 'pending' CHECK (sync_status IN ('pending', 'syncing', 'success', 'failed')),
    error_message TEXT,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    
    UNIQUE(tenant_id, service)
);

-- Add tenant_id to existing tables (for multi-tenancy)
-- Note: This would be done via migrations in a real implementation

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_tenants_slug ON tenants(slug);
CREATE INDEX IF NOT EXISTS idx_tenants_domain ON tenants(domain);
CREATE INDEX IF NOT EXISTS idx_tenants_status ON tenants(status);
CREATE INDEX IF NOT EXISTS idx_tenant_users_tenant_id ON tenant_users(tenant_id);
CREATE INDEX IF NOT EXISTS idx_tenant_users_user_id ON tenant_users(user_id);
CREATE INDEX IF NOT EXISTS idx_tenant_subscriptions_tenant_id ON tenant_subscriptions(tenant_id);
CREATE INDEX IF NOT EXISTS idx_tenant_usage_tenant_id ON tenant_usage(tenant_id);
CREATE INDEX IF NOT EXISTS idx_tenant_usage_period ON tenant_usage(period_start, period_end);
CREATE INDEX IF NOT EXISTS idx_tenant_domains_tenant_id ON tenant_domains(tenant_id);
CREATE INDEX IF NOT EXISTS idx_tenant_domains_domain ON tenant_domains(domain);
CREATE INDEX IF NOT EXISTS idx_tenant_themes_tenant_id ON tenant_themes(tenant_id);
CREATE INDEX IF NOT EXISTS idx_tenant_integrations_tenant_id ON tenant_integrations(tenant_id);
