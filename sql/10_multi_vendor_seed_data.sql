-- ================================
-- MULTI-VENDOR MARKETPLACE SEED DATA
-- ================================

-- Update categories with banners and enhanced info
UPDATE categories SET 
    banner_image = '/images/banners/electronics-banner.jpg',
    banner_mobile_image = '/images/banners/electronics-banner-mobile.jpg',
    banner_title = 'Latest Electronics & Gadgets',
    banner_subtitle = 'Discover cutting-edge technology at unbeatable prices',
    banner_cta_text = 'Shop Electronics',
    banner_cta_link = '/categories/electronics',
    seo_keywords = ARRAY['electronics', 'gadgets', 'technology', 'smartphones', 'laptops'],
    sort_order = 1,
    commission_rate = 3.5
WHERE slug = 'electronics';

UPDATE categories SET 
    banner_image = '/images/banners/fashion-banner.jpg',
    banner_mobile_image = '/images/banners/fashion-banner-mobile.jpg',
    banner_title = 'Fashion & Style',
    banner_subtitle = 'Trendy clothing and accessories for every occasion',
    banner_cta_text = 'Explore Fashion',
    banner_cta_link = '/categories/fashion',
    seo_keywords = ARRAY['fashion', 'clothing', 'accessories', 'style', 'trends'],
    sort_order = 2,
    commission_rate = 8.0
WHERE slug = 'fashion';

UPDATE categories SET 
    banner_image = '/images/banners/home-banner.jpg',
    banner_mobile_image = '/images/banners/home-banner-mobile.jpg',
    banner_title = 'Home & Garden Essentials',
    banner_subtitle = 'Transform your living space with quality products',
    banner_cta_text = 'Shop Home',
    banner_cta_link = '/categories/home-garden',
    seo_keywords = ARRAY['home', 'garden', 'furniture', 'decor', 'appliances'],
    sort_order = 3,
    commission_rate = 6.0
WHERE slug = 'home-garden';

UPDATE categories SET 
    banner_image = '/images/banners/sports-banner.jpg',
    banner_mobile_image = '/images/banners/sports-banner-mobile.jpg',
    banner_title = 'Sports & Fitness',
    banner_subtitle = 'Gear up for your active lifestyle',
    banner_cta_text = 'Get Active',
    banner_cta_link = '/categories/sports',
    seo_keywords = ARRAY['sports', 'fitness', 'outdoor', 'exercise', 'equipment'],
    sort_order = 4,
    commission_rate = 5.5
WHERE slug = 'sports';

-- Insert additional sellers
INSERT INTO users (id, email, username, first_name, last_name, password, role, email_verified) VALUES
('user_seller2', 'fashionstore@marketplace.com', 'fashionstore', 'Sarah', 'Fashion', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/hGzHstqe6', 'SELLER', NOW()),
('user_seller3', 'homegoods@marketplace.com', 'homegoods', 'Mike', 'Home', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/hGzHstqe6', 'SELLER', NOW()),
('user_seller4', 'sportsworld@marketplace.com', 'sportsworld', 'Alex', 'Sports', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/hGzHstqe6', 'SELLER', NOW())
ON CONFLICT (email) DO NOTHING;

-- Enhanced seller profiles with store information
UPDATE seller_profiles SET 
    store_name = 'Tech World',
    store_slug = 'tech-world',
    store_logo = '/images/stores/tech-world-logo.png',
    store_banner = '/images/stores/tech-world-banner.jpg',
    store_description = 'Your one-stop shop for the latest technology and electronics. We offer premium products with excellent customer service.',
    store_address = '{"street": "123 Tech Street", "city": "San Francisco", "state": "CA", "zip": "94105", "country": "USA"}',
    social_links = '{"facebook": "https://facebook.com/techworld", "twitter": "https://twitter.com/techworld", "instagram": "https://instagram.com/techworld"}',
    business_hours = '{"monday": "9:00-18:00", "tuesday": "9:00-18:00", "wednesday": "9:00-18:00", "thursday": "9:00-18:00", "friday": "9:00-18:00", "saturday": "10:00-16:00", "sunday": "closed"}',
    shipping_policies = 'Free shipping on orders over $75. Same-day delivery available in select areas.',
    return_policies = '30-day return policy. Items must be in original condition.',
    minimum_order_amount = 25.00,
    free_shipping_threshold = 75.00,
    commission_rate = 3.5,
    rating = 4.8,
    total_sales = 1250,
    total_revenue = 125000.00
WHERE user_id = 'user_seller1';

-- Insert additional seller profiles
INSERT INTO seller_profiles (id, user_id, business_name, store_name, store_slug, description, store_description, store_logo, store_banner, is_verified, verified_at, commission_rate, rating, total_sales, total_revenue) VALUES
('seller_profile2', 'user_seller2', 'Fashion Boutique', 'Style Central', 'style-central', 'Premium fashion and accessories', 'Discover the latest fashion trends and timeless classics. Quality clothing and accessories for every style.', '/images/stores/style-central-logo.png', '/images/stores/style-central-banner.jpg', true, NOW(), 8.0, 4.6, 890, 89000.00),
('seller_profile3', 'user_seller3', 'Home & Living', 'Cozy Home', 'cozy-home', 'Home decor and furniture', 'Transform your house into a home with our curated collection of furniture, decor, and home essentials.', '/images/stores/cozy-home-logo.png', '/images/stores/cozy-home-banner.jpg', true, NOW(), 6.0, 4.7, 650, 78000.00),
('seller_profile4', 'user_seller4', 'Sports Central', 'Active Life', 'active-life', 'Sports and fitness equipment', 'Get active with our premium sports equipment and fitness gear. From beginners to professionals.', '/images/stores/active-life-logo.png', '/images/stores/active-life-banner.jpg', true, NOW(), 5.5, 4.5, 420, 42000.00)
ON CONFLICT (user_id) DO NOTHING;

-- Insert category banners
INSERT INTO category_banners (id, category_id, title, subtitle, description, desktop_image, mobile_image, cta_text, cta_link, position, is_active) VALUES
('banner_electronics_1', 'cat_electronics', 'New Year Tech Sale', 'Up to 50% off on latest gadgets', 'Discover amazing deals on smartphones, laptops, headphones and more', '/images/banners/tech-sale-desktop.jpg', '/images/banners/tech-sale-mobile.jpg', 'Shop Now', '/categories/electronics?sale=true', 1, true),
('banner_fashion_1', 'cat_fashion', 'Spring Collection 2024', 'Fresh styles for the new season', 'Explore our curated collection of spring fashion essentials', '/images/banners/spring-fashion-desktop.jpg', '/images/banners/spring-fashion-mobile.jpg', 'Explore Collection', '/categories/fashion?collection=spring', 1, true),
('banner_home_1', 'cat_home', 'Home Makeover Sale', 'Transform your space', 'Quality furniture and decor at unbeatable prices', '/images/banners/home-makeover-desktop.jpg', '/images/banners/home-makeover-mobile.jpg', 'Start Shopping', '/categories/home-garden?featured=true', 1, true)
ON CONFLICT (id) DO NOTHING;

-- Insert featured collections
INSERT INTO featured_collections (id, name, slug, description, image, is_active, is_featured, sort_order, meta_title, meta_description) VALUES
('collection_bestsellers', 'Best Sellers', 'best-sellers', 'Our most popular products across all categories', '/images/collections/bestsellers.jpg', true, true, 1, 'Best Selling Products | Marketplace', 'Shop the most popular products chosen by our customers'),
('collection_new_arrivals', 'New Arrivals', 'new-arrivals', 'Latest products from our trusted sellers', '/images/collections/new-arrivals.jpg', true, true, 2, 'New Arrivals | Latest Products', 'Discover the newest products added to our marketplace'),
('collection_deals', 'Daily Deals', 'daily-deals', 'Limited time offers and special discounts', '/images/collections/daily-deals.jpg', true, true, 3, 'Daily Deals & Discounts | Save More', 'Find amazing deals and discounts on quality products'),
('collection_premium', 'Premium Selection', 'premium-selection', 'Curated premium products for discerning customers', '/images/collections/premium.jpg', true, false, 4, 'Premium Products | Luxury Selection', 'Explore our premium collection of high-quality products')
ON CONFLICT (slug) DO NOTHING;

-- Add products to featured collections
INSERT INTO collection_products (collection_id, product_id, position) VALUES
-- Best Sellers
('collection_bestsellers', 'prod_headphones', 1),
('collection_bestsellers', 'prod_smartwatch', 2),
('collection_bestsellers', 'prod_coffee_machine', 3),
('collection_bestsellers', 'prod_bluetooth_speaker', 4),

-- New Arrivals
('collection_new_arrivals', 'prod_laptop_stand', 1),
('collection_new_arrivals', 'prod_yoga_mat', 2),
('collection_new_arrivals', 'prod_plant_pot', 3),

-- Daily Deals (products with original_price - on sale)
('collection_deals', 'prod_headphones', 1),
('collection_deals', 'prod_coffee_machine', 2),
('collection_deals', 'prod_laptop_stand', 3),

-- Premium Selection
('collection_premium', 'prod_coffee_machine', 1),
('collection_premium', 'prod_smartwatch', 2)
ON CONFLICT (collection_id, product_id) DO NOTHING;

-- Insert seller subscriptions
INSERT INTO seller_subscriptions (id, seller_id, plan, status, max_products, max_images_per_product, commission_rate, monthly_fee, features) VALUES
('sub_seller1', 'user_seller1', 'premium', 'active', 500, 15, 3.5, 29.99, '{"analytics": true, "priority_support": true, "custom_store_design": true, "bulk_upload": true}'),
('sub_seller2', 'user_seller2', 'basic', 'active', 100, 10, 8.0, 0, '{"analytics": false, "priority_support": false, "custom_store_design": false, "bulk_upload": false}'),
('sub_seller3', 'user_seller3', 'premium', 'active', 500, 15, 6.0, 29.99, '{"analytics": true, "priority_support": true, "custom_store_design": true, "bulk_upload": true}'),
('sub_seller4', 'user_seller4', 'basic', 'active', 100, 10, 5.5, 0, '{"analytics": false, "priority_support": false, "custom_store_design": false, "bulk_upload": false}')
ON CONFLICT DO NOTHING;

-- Insert sample commissions
INSERT INTO commissions (id, order_id, seller_id, order_amount, commission_rate, commission_amount, platform_fee, seller_earnings, status) VALUES
('comm_1', 'order_1', 'user_seller1', 299.99, 3.5, 10.50, 2.00, 287.49, 'paid'),
('comm_2', 'order_2', 'user_seller1', 249.99, 3.5, 8.75, 1.50, 239.74, 'paid')
ON CONFLICT DO NOTHING;

-- Insert seller metrics
INSERT INTO seller_metrics (id, seller_id, period_start, period_end, period_type, total_orders, total_revenue, total_commission, average_order_value, products_sold, unique_customers, customer_satisfaction, order_fulfillment_rate, response_time_hours, return_rate) VALUES
('metrics_seller1_jan', 'user_seller1', '2024-01-01', '2024-01-31', 'monthly', 45, 12500.00, 437.50, 277.78, 67, 38, 4.8, 98.5, 2.5, 2.1),
('metrics_seller2_jan', 'user_seller2', '2024-01-01', '2024-01-31', 'monthly', 32, 8900.00, 712.00, 278.13, 48, 29, 4.6, 95.2, 4.2, 3.8),
('metrics_seller3_jan', 'user_seller3', '2024-01-01', '2024-01-31', 'monthly', 28, 7800.00, 468.00, 278.57, 35, 24, 4.7, 96.8, 3.1, 2.9),
('metrics_seller4_jan', 'user_seller4', '2024-01-01', '2024-01-31', 'monthly', 18, 4200.00, 231.00, 233.33, 22, 16, 4.5, 94.1, 5.8, 4.2)
ON CONFLICT (seller_id, period_start, period_type) DO NOTHING;

-- Insert category configurations
INSERT INTO category_configs (category_id, config_key, config_value) VALUES
('cat_electronics', 'featured_brands', '["brand_soundtech", "brand_watchtech", "brand_techgear"]'),
('cat_electronics', 'show_specifications', 'true'),
('cat_electronics', 'warranty_required', 'true'),
('cat_electronics', 'max_images', '10'),

('cat_fashion', 'size_chart_required', 'true'),
('cat_fashion', 'color_variants', 'true'),
('cat_fashion', 'seasonal_collections', 'true'),
('cat_fashion', 'max_images', '8'),

('cat_home', 'room_categories', '["living_room", "bedroom", "kitchen", "bathroom", "garden"]'),
('cat_home', 'assembly_required', 'true'),
('cat_home', 'material_info_required', 'true'),
('cat_home', 'max_images', '12'),

('cat_sports', 'skill_level_tags', '["beginner", "intermediate", "advanced", "professional"]'),
('cat_sports', 'equipment_type', '["indoor", "outdoor", "water_sports", "winter_sports"]'),
('cat_sports', 'safety_info_required', 'true'),
('cat_sports', 'max_images', '8')
ON CONFLICT (category_id, config_key) DO NOTHING;

-- Insert seller configurations
INSERT INTO seller_configs (seller_id, config_key, config_value) VALUES
('user_seller1', 'store_theme', '{"primary_color": "#2563EB", "secondary_color": "#10B981", "font": "Inter"}'),
('user_seller1', 'shipping_zones', '[{"name": "Local", "countries": ["US"], "states": ["CA", "NY"], "cost": 5.99}, {"name": "National", "countries": ["US"], "cost": 9.99}]'),
('user_seller1', 'payment_methods', '["stripe", "paypal"]'),
('user_seller1', 'auto_accept_orders', 'true'),

('user_seller2', 'store_theme', '{"primary_color": "#EC4899", "secondary_color": "#F59E0B", "font": "Poppins"}'),
('user_seller2', 'size_guide', '{"tops": {"S": "32-34", "M": "36-38", "L": "40-42"}, "bottoms": {"S": "28-30", "M": "32-34", "L": "36-38"}}'),
('user_seller2', 'return_window_days', '30'),

('user_seller3', 'store_theme', '{"primary_color": "#059669", "secondary_color": "#DC2626", "font": "Roboto"}'),
('user_seller3', 'assembly_service', 'true'),
('user_seller3', 'delivery_options', '["standard", "white_glove", "curbside"]'),

('user_seller4', 'store_theme', '{"primary_color": "#DC2626", "secondary_color": "#2563EB", "font": "Open Sans"}'),
('user_seller4', 'equipment_rental', 'true'),
('user_seller4', 'skill_level_recommendations', 'true')
ON CONFLICT (seller_id, config_key) DO NOTHING;

-- Insert seller followers
INSERT INTO seller_followers (seller_id, customer_id) VALUES
('user_seller1', 'user_customer1'),
('user_seller1', 'user_customer2'),
('user_seller2', 'user_customer1'),
('user_seller3', 'user_customer2')
ON CONFLICT (seller_id, customer_id) DO NOTHING;

-- Insert seller announcements
INSERT INTO seller_announcements (id, seller_id, title, content, type, is_active) VALUES
('ann_1', 'user_seller1', 'New Product Launch', 'Excited to announce our latest collection of wireless earbuds with advanced noise cancellation!', 'new_product', true),
('ann_2', 'user_seller1', 'Holiday Sale', 'Get 20% off on all electronics this weekend. Use code HOLIDAY20 at checkout.', 'promotion', true),
('ann_3', 'user_seller2', 'Spring Collection Available', 'Our new spring fashion collection is now live! Fresh styles and vibrant colors await.', 'new_product', true),
('ann_4', 'user_seller3', 'Updated Return Policy', 'We have extended our return window to 45 days for all furniture purchases.', 'policy_update', true)
ON CONFLICT DO NOTHING;
