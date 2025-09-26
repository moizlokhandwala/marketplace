-- ================================
-- SEARCH & ANALYTICS SYSTEM
-- ================================

-- Search queries (for analytics and improvements)
CREATE TABLE IF NOT EXISTS search_queries (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id TEXT REFERENCES users(id),
    query TEXT NOT NULL,
    results_count INTEGER DEFAULT 0,
    
    -- Search filters used
    category_id TEXT REFERENCES categories(id),
    brand_id TEXT REFERENCES brands(id),
    min_price DECIMAL(10,2),
    max_price DECIMAL(10,2),
    sort_by TEXT,
    
    -- User interaction
    clicked_product_id TEXT REFERENCES products(id),
    session_id TEXT,
    ip_address INET,
    user_agent TEXT,
    
    created_at TIMESTAMP DEFAULT NOW()
);

-- Product views (for analytics and recommendations)
CREATE TABLE IF NOT EXISTS product_views (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    user_id TEXT REFERENCES users(id),
    
    -- View details
    session_id TEXT,
    ip_address INET,
    user_agent TEXT,
    referrer TEXT,
    
    -- Time spent
    view_duration INTEGER, -- seconds
    
    created_at TIMESTAMP DEFAULT NOW()
);

-- Category views
CREATE TABLE IF NOT EXISTS category_views (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    category_id TEXT NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
    user_id TEXT REFERENCES users(id),
    
    session_id TEXT,
    ip_address INET,
    
    created_at TIMESTAMP DEFAULT NOW()
);

-- Popular searches (materialized view for performance)
CREATE TABLE IF NOT EXISTS popular_searches (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    query TEXT UNIQUE NOT NULL,
    search_count INTEGER DEFAULT 1,
    last_searched TIMESTAMP DEFAULT NOW(),
    
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Product statistics (updated via triggers)
CREATE TABLE IF NOT EXISTS product_stats (
    product_id TEXT PRIMARY KEY REFERENCES products(id) ON DELETE CASCADE,
    
    -- View stats
    view_count INTEGER DEFAULT 0,
    unique_view_count INTEGER DEFAULT 0,
    
    -- Cart stats
    cart_add_count INTEGER DEFAULT 0,
    cart_remove_count INTEGER DEFAULT 0,
    
    -- Wishlist stats
    wishlist_add_count INTEGER DEFAULT 0,
    wishlist_remove_count INTEGER DEFAULT 0,
    
    -- Purchase stats
    purchase_count INTEGER DEFAULT 0,
    revenue DECIMAL(12,2) DEFAULT 0,
    
    -- Review stats
    review_count INTEGER DEFAULT 0,
    average_rating DECIMAL(3,2) DEFAULT 0,
    
    -- Conversion rates
    view_to_cart_rate DECIMAL(5,4) DEFAULT 0,
    cart_to_purchase_rate DECIMAL(5,4) DEFAULT 0,
    
    updated_at TIMESTAMP DEFAULT NOW()
);

-- User behavior tracking
CREATE TABLE IF NOT EXISTS user_sessions (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id TEXT REFERENCES users(id),
    session_id TEXT UNIQUE NOT NULL,
    
    -- Session details
    ip_address INET,
    user_agent TEXT,
    device_type TEXT, -- mobile, tablet, desktop
    browser TEXT,
    os TEXT,
    country TEXT,
    city TEXT,
    
    -- Session metrics
    page_views INTEGER DEFAULT 0,
    products_viewed INTEGER DEFAULT 0,
    time_spent INTEGER DEFAULT 0, -- seconds
    
    -- Conversion tracking
    signed_up BOOLEAN DEFAULT false,
    made_purchase BOOLEAN DEFAULT false,
    purchase_value DECIMAL(10,2) DEFAULT 0,
    
    started_at TIMESTAMP DEFAULT NOW(),
    ended_at TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- A/B testing experiments
CREATE TABLE IF NOT EXISTS experiments (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    name TEXT UNIQUE NOT NULL,
    description TEXT,
    
    -- Experiment config
    variants JSONB NOT NULL, -- Array of variant configurations
    traffic_allocation DECIMAL(3,2) DEFAULT 1.0, -- 0.0 to 1.0
    
    -- Status
    is_active BOOLEAN DEFAULT false,
    
    started_at TIMESTAMP,
    ended_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- User experiment assignments
CREATE TABLE IF NOT EXISTS user_experiments (
    id TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
    user_id TEXT REFERENCES users(id),
    session_id TEXT,
    experiment_id TEXT NOT NULL REFERENCES experiments(id),
    variant TEXT NOT NULL,
    
    -- Conversion tracking
    converted BOOLEAN DEFAULT false,
    conversion_value DECIMAL(10,2) DEFAULT 0,
    
    assigned_at TIMESTAMP DEFAULT NOW(),
    converted_at TIMESTAMP
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_search_queries_user_id ON search_queries(user_id);
CREATE INDEX IF NOT EXISTS idx_search_queries_query ON search_queries(query);
CREATE INDEX IF NOT EXISTS idx_search_queries_created_at ON search_queries(created_at);
CREATE INDEX IF NOT EXISTS idx_product_views_product_id ON product_views(product_id);
CREATE INDEX IF NOT EXISTS idx_product_views_user_id ON product_views(user_id);
CREATE INDEX IF NOT EXISTS idx_product_views_created_at ON product_views(created_at);
CREATE INDEX IF NOT EXISTS idx_category_views_category_id ON category_views(category_id);
CREATE INDEX IF NOT EXISTS idx_popular_searches_search_count ON popular_searches(search_count DESC);
CREATE INDEX IF NOT EXISTS idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_user_sessions_session_id ON user_sessions(session_id);
CREATE INDEX IF NOT EXISTS idx_user_experiments_user_id ON user_experiments(user_id);
CREATE INDEX IF NOT EXISTS idx_user_experiments_experiment_id ON user_experiments(experiment_id);
