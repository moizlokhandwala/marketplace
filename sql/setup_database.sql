-- ================================
-- MARKETPLACE DATABASE SETUP
-- Complete database schema for marketplace SaaS
-- ================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "btree_gin";

-- Set timezone
SET timezone = 'UTC';

-- ================================
-- 1. AUTHENTICATION & USER MANAGEMENT
-- ================================
\i 01_auth_tables.sql

-- ================================
-- 2. PRODUCT CATALOG SYSTEM
-- ================================
\i 02_product_tables.sql

-- ================================
-- 3. SHOPPING CART & WISHLIST
-- ================================
\i 03_cart_wishlist_tables.sql

-- ================================
-- 4. ORDER MANAGEMENT SYSTEM
-- ================================
\i 04_order_tables.sql

-- ================================
-- 5. REVIEWS & RATINGS SYSTEM
-- ================================
\i 05_review_tables.sql

-- ================================
-- 6. SEARCH & ANALYTICS SYSTEM
-- ================================
\i 06_search_analytics_tables.sql

-- ================================
-- 7. MULTI-TENANT SAAS SYSTEM
-- ================================
\i 07_saas_tables.sql

-- ================================
-- 8. SAMPLE DATA
-- ================================
\i 08_seed_data.sql

-- ================================
-- 9. MULTI-VENDOR ENHANCEMENTS
-- ================================
\i 09_multi_vendor_enhancements.sql

-- ================================
-- 10. MULTI-VENDOR SAMPLE DATA
-- ================================
\i 10_multi_vendor_seed_data.sql

-- ================================
-- TRIGGERS & FUNCTIONS
-- ================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply updated_at triggers to relevant tables
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_brands_updated_at BEFORE UPDATE ON brands FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_reviews_updated_at BEFORE UPDATE ON reviews FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_addresses_updated_at BEFORE UPDATE ON addresses FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_seller_profiles_updated_at BEFORE UPDATE ON seller_profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_cart_items_updated_at BEFORE UPDATE ON cart_items FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_product_variants_updated_at BEFORE UPDATE ON product_variants FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_tenants_updated_at BEFORE UPDATE ON tenants FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to update product stats when reviews are added/updated
CREATE OR REPLACE FUNCTION update_product_review_stats()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' OR TG_OP = 'UPDATE' THEN
        UPDATE product_stats 
        SET 
            review_count = (SELECT COUNT(*) FROM reviews WHERE product_id = NEW.product_id AND is_approved = true),
            average_rating = (SELECT ROUND(AVG(rating)::numeric, 2) FROM reviews WHERE product_id = NEW.product_id AND is_approved = true),
            updated_at = NOW()
        WHERE product_id = NEW.product_id;
        
        -- Insert if doesn't exist
        INSERT INTO product_stats (product_id, review_count, average_rating)
        SELECT NEW.product_id, 1, NEW.rating
        WHERE NOT EXISTS (SELECT 1 FROM product_stats WHERE product_id = NEW.product_id);
        
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE product_stats 
        SET 
            review_count = (SELECT COUNT(*) FROM reviews WHERE product_id = OLD.product_id AND is_approved = true),
            average_rating = (SELECT COALESCE(ROUND(AVG(rating)::numeric, 2), 0) FROM reviews WHERE product_id = OLD.product_id AND is_approved = true),
            updated_at = NOW()
        WHERE product_id = OLD.product_id;
        
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$ language 'plpgsql';

-- Apply review stats trigger
CREATE TRIGGER update_product_review_stats_trigger
    AFTER INSERT OR UPDATE OR DELETE ON reviews
    FOR EACH ROW EXECUTE FUNCTION update_product_review_stats();

-- Function to generate order numbers
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.order_number IS NULL THEN
        NEW.order_number := 'ORD-' || TO_CHAR(NOW(), 'YYYY') || '-' || LPAD(nextval('order_number_seq')::text, 6, '0');
    END IF;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create sequence for order numbers
CREATE SEQUENCE IF NOT EXISTS order_number_seq START 1;

-- Apply order number trigger
CREATE TRIGGER generate_order_number_trigger
    BEFORE INSERT ON orders
    FOR EACH ROW EXECUTE FUNCTION generate_order_number();

-- ================================
-- VIEWS FOR COMMON QUERIES
-- ================================

-- Product list view with aggregated data
CREATE OR REPLACE VIEW product_list_view AS
SELECT 
    p.*,
    c.name as category_name,
    c.slug as category_slug,
    b.name as brand_name,
    b.slug as brand_slug,
    u.first_name || ' ' || u.last_name as seller_name,
    sp.business_name as seller_business_name,
    ps.view_count,
    ps.review_count,
    ps.average_rating,
    ps.purchase_count,
    (SELECT url FROM product_images WHERE product_id = p.id ORDER BY position LIMIT 1) as primary_image
FROM products p
LEFT JOIN categories c ON p.category_id = c.id
LEFT JOIN brands b ON p.brand_id = b.id
LEFT JOIN users u ON p.seller_id = u.id
LEFT JOIN seller_profiles sp ON u.id = sp.user_id
LEFT JOIN product_stats ps ON p.id = ps.product_id
WHERE p.is_active = true;

-- Order summary view
CREATE OR REPLACE VIEW order_summary_view AS
SELECT 
    o.*,
    u.first_name || ' ' || u.last_name as customer_name,
    u.email as customer_email,
    COUNT(oi.id) as item_count,
    STRING_AGG(oi.product_name, ', ') as product_names
FROM orders o
LEFT JOIN users u ON o.user_id = u.id
LEFT JOIN order_items oi ON o.id = oi.order_id
GROUP BY o.id, u.first_name, u.last_name, u.email;

-- User dashboard stats view
CREATE OR REPLACE VIEW user_dashboard_stats AS
SELECT 
    u.id as user_id,
    COUNT(DISTINCT o.id) as total_orders,
    COALESCE(SUM(o.total), 0) as total_spent,
    COUNT(DISTINCT wi.id) as wishlist_count,
    COUNT(DISTINCT ci.id) as cart_count,
    COUNT(DISTINCT r.id) as review_count
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
LEFT JOIN wishlist_items wi ON u.id = wi.user_id
LEFT JOIN cart_items ci ON u.id = ci.user_id
LEFT JOIN reviews r ON u.id = r.user_id
GROUP BY u.id;

-- ================================
-- PERFORMANCE OPTIMIZATIONS
-- ================================

-- Composite indexes for common queries
CREATE INDEX IF NOT EXISTS idx_products_category_active ON products(category_id, is_active);
CREATE INDEX IF NOT EXISTS idx_products_seller_active ON products(seller_id, is_active);
CREATE INDEX IF NOT EXISTS idx_products_featured_active ON products(is_featured, is_active);
CREATE INDEX IF NOT EXISTS idx_products_price_active ON products(price, is_active);
CREATE INDEX IF NOT EXISTS idx_orders_user_status ON orders(user_id, status);
CREATE INDEX IF NOT EXISTS idx_orders_created_status ON orders(created_at, status);
CREATE INDEX IF NOT EXISTS idx_reviews_product_approved ON reviews(product_id, is_approved);

-- Partial indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_active_only ON products(created_at) WHERE is_active = true;
CREATE INDEX IF NOT EXISTS idx_orders_pending ON orders(created_at) WHERE status = 'PENDING';
CREATE INDEX IF NOT EXISTS idx_reviews_approved_only ON reviews(created_at) WHERE is_approved = true;

-- ================================
-- COMPLETION MESSAGE
-- ================================

DO $$
BEGIN
    RAISE NOTICE '✅ Database setup completed successfully!';
    RAISE NOTICE '📊 Tables created: %', (SELECT COUNT(*) FROM information_schema.tables WHERE table_schema = 'public');
    RAISE NOTICE '🔍 Indexes created: %', (SELECT COUNT(*) FROM pg_indexes WHERE schemaname = 'public');
    RAISE NOTICE '⚡ Triggers created: %', (SELECT COUNT(*) FROM information_schema.triggers WHERE trigger_schema = 'public');
    RAISE NOTICE '👤 Sample users created with credentials:';
    RAISE NOTICE '   Admin: admin@marketplace.com / admin123';
    RAISE NOTICE '   Seller: seller@marketplace.com / seller123';
    RAISE NOTICE '   Customer1: customer1@example.com / customer123';
    RAISE NOTICE '   Customer2: customer2@example.com / customer123';
    RAISE NOTICE '🛍️ Sample products: %', (SELECT COUNT(*) FROM products);
    RAISE NOTICE '📝 Sample reviews: %', (SELECT COUNT(*) FROM reviews);
    RAISE NOTICE '🎯 Database is ready for development!';
END $$;
