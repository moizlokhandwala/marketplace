-- ================================
-- SAMPLE DATA FOR DEVELOPMENT
-- ================================

-- Insert Categories
INSERT INTO categories (id, name, slug, description, image) VALUES
('cat_electronics', 'Electronics', 'electronics', 'Electronic devices and gadgets', '/images/categories/electronics.jpg'),
('cat_fashion', 'Fashion', 'fashion', 'Clothing and accessories', '/images/categories/fashion.jpg'),
('cat_home', 'Home & Garden', 'home-garden', 'Home improvement and garden supplies', '/images/categories/home.jpg'),
('cat_sports', 'Sports & Outdoors', 'sports', 'Sports equipment and outdoor gear', '/images/categories/sports.jpg'),
('cat_books', 'Books', 'books', 'Books and educational materials', '/images/categories/books.jpg'),
('cat_toys', 'Toys & Games', 'toys-games', 'Toys and games for all ages', '/images/categories/toys.jpg')
ON CONFLICT (slug) DO NOTHING;

-- Insert Brands
INSERT INTO brands (id, name, slug, description, logo) VALUES
('brand_soundtech', 'SoundTech', 'soundtech', 'Premium audio equipment', '/images/brands/soundtech.png'),
('brand_watchtech', 'WatchTech', 'watchtech', 'Smart watches and wearables', '/images/brands/watchtech.png'),
('brand_brewmaster', 'BrewMaster', 'brewmaster', 'Coffee and brewing equipment', '/images/brands/brewmaster.png'),
('brand_fitpro', 'FitPro', 'fitpro', 'Fitness and sports equipment', '/images/brands/fitpro.png'),
('brand_homeplus', 'HomePlus', 'homeplus', 'Home and garden products', '/images/brands/homeplus.png'),
('brand_techgear', 'TechGear', 'techgear', 'Technology accessories', '/images/brands/techgear.png')
ON CONFLICT (slug) DO NOTHING;

-- Insert Admin User (password: admin123)
INSERT INTO users (id, email, username, first_name, last_name, password, role, email_verified) VALUES
('user_admin', 'admin@marketplace.com', 'admin', 'Admin', 'User', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/hGzHstqe6', 'ADMIN', NOW())
ON CONFLICT (email) DO NOTHING;

-- Insert Seller User (password: seller123)
INSERT INTO users (id, email, username, first_name, last_name, password, role, email_verified) VALUES
('user_seller1', 'seller@marketplace.com', 'seller', 'John', 'Seller', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/hGzHstqe6', 'SELLER', NOW())
ON CONFLICT (email) DO NOTHING;

-- Insert Customer Users
INSERT INTO users (id, email, username, first_name, last_name, password, role, email_verified) VALUES
('user_customer1', 'customer1@example.com', 'customer1', 'Alice', 'Johnson', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/hGzHstqe6', 'CUSTOMER', NOW()),
('user_customer2', 'customer2@example.com', 'customer2', 'Bob', 'Smith', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/hGzHstqe6', 'CUSTOMER', NOW())
ON CONFLICT (email) DO NOTHING;

-- Insert Seller Profile
INSERT INTO seller_profiles (id, user_id, business_name, description, is_verified, verified_at) VALUES
('seller_profile1', 'user_seller1', 'Tech Store', 'Premium electronics and gadgets', true, NOW())
ON CONFLICT (user_id) DO NOTHING;

-- Insert Sample Products
INSERT INTO products (id, seller_id, category_id, brand_id, name, slug, description, short_description, price, original_price, stock, is_featured, is_active) VALUES
('prod_headphones', 'user_seller1', 'cat_electronics', 'brand_soundtech', 'Wireless Bluetooth Headphones', 'wireless-bluetooth-headphones', 'Premium wireless headphones with noise cancellation and 30-hour battery life. Perfect for music lovers and professionals.', 'Premium wireless headphones with noise cancellation.', 299.99, 399.99, 50, true, true),
('prod_smartwatch', 'user_seller1', 'cat_electronics', 'brand_watchtech', 'Smart Fitness Watch', 'smart-fitness-watch', 'Advanced fitness tracking with heart rate monitor, GPS, and 7-day battery life. Track your workouts and health metrics.', 'Advanced fitness tracking with heart rate monitor.', 249.99, NULL, 30, true, true),
('prod_coffee_machine', 'user_seller1', 'cat_home', 'brand_brewmaster', 'Professional Coffee Machine', 'professional-coffee-machine', 'Barista-quality espresso machine with built-in grinder and milk frother. Make cafe-quality coffee at home.', 'Barista-quality espresso machine with built-in grinder.', 899.99, 1199.99, 15, true, true),
('prod_yoga_mat', 'user_seller1', 'cat_sports', 'brand_fitpro', 'Premium Yoga Mat', 'premium-yoga-mat', 'Non-slip yoga mat made from eco-friendly materials. Perfect for yoga, pilates, and fitness exercises.', 'Non-slip yoga mat made from eco-friendly materials.', 49.99, NULL, 100, false, true),
('prod_laptop_stand', 'user_seller1', 'cat_electronics', 'brand_techgear', 'Adjustable Laptop Stand', 'adjustable-laptop-stand', 'Ergonomic laptop stand with adjustable height and angle. Improve your posture while working.', 'Ergonomic laptop stand with adjustable height.', 79.99, 99.99, 75, false, true),
('prod_plant_pot', 'user_seller1', 'cat_home', 'brand_homeplus', 'Ceramic Plant Pot Set', 'ceramic-plant-pot-set', 'Beautiful ceramic plant pots in various sizes. Perfect for indoor plants and home decoration.', 'Beautiful ceramic plant pots in various sizes.', 34.99, NULL, 200, false, true),
('prod_bluetooth_speaker', 'user_seller1', 'cat_electronics', 'brand_soundtech', 'Portable Bluetooth Speaker', 'portable-bluetooth-speaker', 'Waterproof Bluetooth speaker with 360-degree sound and 12-hour battery life.', 'Waterproof Bluetooth speaker with 360-degree sound.', 129.99, 159.99, 60, true, true),
('prod_running_shoes', 'user_seller1', 'cat_sports', 'brand_fitpro', 'Professional Running Shoes', 'professional-running-shoes', 'Lightweight running shoes with advanced cushioning and breathable mesh upper.', 'Lightweight running shoes with advanced cushioning.', 149.99, NULL, 40, false, true)
ON CONFLICT (slug) DO NOTHING;

-- Insert Product Images
INSERT INTO product_images (id, product_id, url, alt, position) VALUES
-- Headphones
('img_headphones_1', 'prod_headphones', '/images/products/headphones-1.jpg', 'Wireless Bluetooth Headphones - Main View', 0),
('img_headphones_2', 'prod_headphones', '/images/products/headphones-2.jpg', 'Wireless Bluetooth Headphones - Side View', 1),
('img_headphones_3', 'prod_headphones', '/images/products/headphones-3.jpg', 'Wireless Bluetooth Headphones - Folded', 2),

-- Smart Watch
('img_smartwatch_1', 'prod_smartwatch', '/images/products/smartwatch-1.jpg', 'Smart Fitness Watch - Main View', 0),
('img_smartwatch_2', 'prod_smartwatch', '/images/products/smartwatch-2.jpg', 'Smart Fitness Watch - Display', 1),

-- Coffee Machine
('img_coffee_1', 'prod_coffee_machine', '/images/products/coffee-machine-1.jpg', 'Professional Coffee Machine - Main View', 0),
('img_coffee_2', 'prod_coffee_machine', '/images/products/coffee-machine-2.jpg', 'Professional Coffee Machine - In Use', 1),

-- Yoga Mat
('img_yoga_1', 'prod_yoga_mat', '/images/products/yoga-mat-1.jpg', 'Premium Yoga Mat - Main View', 0),
('img_yoga_2', 'prod_yoga_mat', '/images/products/yoga-mat-2.jpg', 'Premium Yoga Mat - In Use', 1),

-- Laptop Stand
('img_laptop_1', 'prod_laptop_stand', '/images/products/laptop-stand-1.jpg', 'Adjustable Laptop Stand - Main View', 0),
('img_laptop_2', 'prod_laptop_stand', '/images/products/laptop-stand-2.jpg', 'Adjustable Laptop Stand - Adjusted', 1),

-- Plant Pot
('img_plant_1', 'prod_plant_pot', '/images/products/plant-pot-1.jpg', 'Ceramic Plant Pot Set - Main View', 0),
('img_plant_2', 'prod_plant_pot', '/images/products/plant-pot-2.jpg', 'Ceramic Plant Pot Set - With Plants', 1),

-- Bluetooth Speaker
('img_speaker_1', 'prod_bluetooth_speaker', '/images/products/bluetooth-speaker-1.jpg', 'Portable Bluetooth Speaker - Main View', 0),
('img_speaker_2', 'prod_bluetooth_speaker', '/images/products/bluetooth-speaker-2.jpg', 'Portable Bluetooth Speaker - Waterproof', 1),

-- Running Shoes
('img_shoes_1', 'prod_running_shoes', '/images/products/running-shoes-1.jpg', 'Professional Running Shoes - Main View', 0),
('img_shoes_2', 'prod_running_shoes', '/images/products/running-shoes-2.jpg', 'Professional Running Shoes - Side View', 1)
ON CONFLICT (id) DO NOTHING;

-- Insert Product Variants (for shoes)
INSERT INTO product_variants (id, product_id, name, value, stock) VALUES
('var_shoes_size_8', 'prod_running_shoes', 'Size', '8', 10),
('var_shoes_size_9', 'prod_running_shoes', 'Size', '9', 15),
('var_shoes_size_10', 'prod_running_shoes', 'Size', '10', 10),
('var_shoes_size_11', 'prod_running_shoes', 'Size', '11', 5)
ON CONFLICT (product_id, name, value) DO NOTHING;

-- Insert Sample Reviews
INSERT INTO reviews (id, user_id, product_id, rating, title, comment, is_verified) VALUES
('rev_1', 'user_customer1', 'prod_headphones', 5, 'Amazing sound quality!', 'These headphones are incredible. The noise cancellation works perfectly and the battery lasts all day.', true),
('rev_2', 'user_customer2', 'prod_headphones', 4, 'Great value for money', 'Good headphones for the price. Comfortable to wear for long periods.', true),
('rev_3', 'user_customer1', 'prod_smartwatch', 5, 'Perfect fitness companion', 'Love tracking my workouts with this watch. The heart rate monitor is very accurate.', true),
('rev_4', 'user_customer2', 'prod_coffee_machine', 4, 'Makes great coffee', 'The coffee tastes amazing, but the machine is quite large. Make sure you have counter space.', true)
ON CONFLICT (user_id, product_id) DO NOTHING;

-- Insert Sample Addresses
INSERT INTO addresses (id, user_id, type, first_name, last_name, address1, city, state, postal_code, country, is_default) VALUES
('addr_1', 'user_customer1', 'BOTH', 'Alice', 'Johnson', '123 Main St', 'New York', 'NY', '10001', 'US', true),
('addr_2', 'user_customer2', 'SHIPPING', 'Bob', 'Smith', '456 Oak Ave', 'Los Angeles', 'CA', '90210', 'US', true)
ON CONFLICT DO NOTHING;

-- Insert Sample Orders
INSERT INTO orders (id, order_number, user_id, subtotal, shipping, tax, total, status, payment_status, shipping_address, billing_address) VALUES
('order_1', 'ORD-2024-001', 'user_customer1', 299.99, 9.99, 24.00, 333.98, 'DELIVERED', 'COMPLETED', 
 '{"firstName": "Alice", "lastName": "Johnson", "address1": "123 Main St", "city": "New York", "state": "NY", "postalCode": "10001", "country": "US"}',
 '{"firstName": "Alice", "lastName": "Johnson", "address1": "123 Main St", "city": "New York", "state": "NY", "postalCode": "10001", "country": "US"}'),
('order_2', 'ORD-2024-002', 'user_customer2', 249.99, 0.00, 20.00, 269.99, 'SHIPPED', 'COMPLETED',
 '{"firstName": "Bob", "lastName": "Smith", "address1": "456 Oak Ave", "city": "Los Angeles", "state": "CA", "postalCode": "90210", "country": "US"}',
 '{"firstName": "Bob", "lastName": "Smith", "address1": "456 Oak Ave", "city": "Los Angeles", "state": "CA", "postalCode": "90210", "country": "US"}')
ON CONFLICT (order_number) DO NOTHING;

-- Insert Order Items
INSERT INTO order_items (id, order_id, product_id, product_name, quantity, price, total) VALUES
('oi_1', 'order_1', 'prod_headphones', 'Wireless Bluetooth Headphones', 1, 299.99, 299.99),
('oi_2', 'order_2', 'prod_smartwatch', 'Smart Fitness Watch', 1, 249.99, 249.99)
ON CONFLICT DO NOTHING;

-- Insert Sample Wishlist Items
INSERT INTO wishlist_items (id, user_id, product_id) VALUES
('wish_1', 'user_customer1', 'prod_coffee_machine'),
('wish_2', 'user_customer1', 'prod_yoga_mat'),
('wish_3', 'user_customer2', 'prod_headphones'),
('wish_4', 'user_customer2', 'prod_laptop_stand')
ON CONFLICT (user_id, product_id) DO NOTHING;

-- Insert Sample Cart Items
INSERT INTO cart_items (id, user_id, product_id, quantity) VALUES
('cart_1', 'user_customer1', 'prod_bluetooth_speaker', 1),
('cart_2', 'user_customer2', 'prod_plant_pot', 2)
ON CONFLICT (user_id, product_id, variant_id) DO NOTHING;

-- Initialize Product Stats
INSERT INTO product_stats (product_id, view_count, review_count, average_rating) VALUES
('prod_headphones', 150, 2, 4.50),
('prod_smartwatch', 89, 1, 5.00),
('prod_coffee_machine', 67, 1, 4.00),
('prod_yoga_mat', 45, 0, 0.00),
('prod_laptop_stand', 34, 0, 0.00),
('prod_plant_pot', 23, 0, 0.00),
('prod_bluetooth_speaker', 78, 0, 0.00),
('prod_running_shoes', 56, 0, 0.00)
ON CONFLICT (product_id) DO NOTHING;

-- Insert Popular Searches
INSERT INTO popular_searches (query, search_count) VALUES
('headphones', 45),
('smart watch', 32),
('coffee machine', 28),
('yoga mat', 19),
('bluetooth speaker', 15),
('laptop stand', 12),
('running shoes', 18),
('plant pot', 8)
ON CONFLICT (query) DO NOTHING;
