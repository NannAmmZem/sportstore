-- ================================================
-- NANN SportStore Sample Data
-- ================================================

-- ================================================
-- Sample Users
-- ================================================
INSERT INTO users (email, password_hash, full_name, role, enabled, created_at) VALUES
('admin@sportstore.com', '$2a$10$xZ8kL9Y6mQg7vP4W1.z8XOhYQ7rF5vG3hN2jE8cK6mD9pB0qA1sT2', 'Admin User', 'ROLE_ADMIN', true, CURRENT_TIMESTAMP),
('john@example.com', '$2a$10$xZ8kL9Y6mQg7vP4W1.z8XOhYQ7rF5vG3hN2jE8cK6mD9pB0qA1sT2', 'John Doe', 'ROLE_USER', true, CURRENT_TIMESTAMP),
('jane@example.com', '$2a$10$xZ8kL9Y6mQg7vP4W1.z8XOhYQ7rF5vG3hN2jE8cK6mD9pB0qA1sT2', 'Jane Smith', 'ROLE_USER', true, CURRENT_TIMESTAMP);

-- Note: Password is 'Admin123!' for admin and 'password123' for users

-- ================================================
-- Sample Categories
-- ================================================
INSERT INTO categories (name, slug, description) VALUES
('Shoes', 'shoes', 'Athletic and lifestyle footwear'),
('Clothing', 'clothing', 'Sportswear and apparel'),
('Accessories', 'accessories', 'Sports accessories and gear'),
('Running', 'running', 'Running shoes and gear'),
('Basketball', 'basketball', 'Basketball shoes and apparel'),
('Soccer', 'soccer', 'Soccer cleats and equipment'),
('Training', 'training', 'Training and gym gear');

-- ================================================
-- Sample Products
-- ================================================
INSERT INTO products (name, slug, description, price, image_url, gender, category_id, featured, active, created_at) VALUES
-- Running Shoes
('Nike Air Zoom Pegasus 40', 'nike-air-zoom-pegasus-40', 'Premium running shoes with responsive cushioning for everyday training', 129.99, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff', 'UNISEX', 4, true, true, CURRENT_TIMESTAMP),
('Adidas Ultraboost 23', 'adidas-ultraboost-23', 'Energy-returning running shoes with Boost cushioning', 189.99, 'https://images.unsplash.com/photo-1608231387042-66d1773070a5', 'UNISEX', 4, true, true, CURRENT_TIMESTAMP),

-- Basketball Shoes  
('Nike LeBron XX', 'nike-lebron-xx', 'Signature basketball shoes designed for power and control', 199.99, 'https://images.unsplash.com/photo-1579338559194-a162d19bf842', 'UNISEX', 5, true, true, CURRENT_TIMESTAMP),
('Jordan Retro 1 High', 'jordan-retro-1-high', 'Iconic basketball shoes with timeless style', 169.99, 'https://images.unsplash.com/photo-1584735174965-c5833e8d9b51', 'UNISEX', 5, false, true, CURRENT_TIMESTAMP),

-- Soccer Cleats
('Nike Mercurial Vapor', 'nike-mercurial-vapor', 'Lightweight soccer cleats for speed', 229.99, 'https://images.unsplash.com/photo-1511886929837-354d827aae26', 'UNISEX', 6, true, true, CURRENT_TIMESTAMP),
('Adidas Predator Edge', 'adidas-predator-edge', 'Control-focused soccer cleats', 199.99, 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55', 'UNISEX', 6, false, true, CURRENT_TIMESTAMP),

-- Clothing
('Nike Dri-FIT Training Top', 'nike-dri-fit-training-top', 'Moisture-wicking athletic shirt', 39.99, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab', 'MEN', 2, false, true, CURRENT_TIMESTAMP),
('Adidas Essentials Hoodie', 'adidas-essentials-hoodie', 'Comfortable pullover hoodie', 59.99, 'https://images.unsplash.com/photo-1556821840-3a63f95609a7', 'UNISEX', 2, true, true, CURRENT_TIMESTAMP),
('Nike Pro Training Shorts', 'nike-pro-training-shorts', 'Flexible training shorts', 34.99, 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b', 'MEN', 2, false, true, CURRENT_TIMESTAMP),
('Under Armour Compression Pants', 'ua-compression-pants', 'Performance compression leggings', 49.99, 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1', 'WOMEN', 2, false, true, CURRENT_TIMESTAMP),

-- Accessories
('Nike Sport Backpack', 'nike-sport-backpack', 'Durable backpack with laptop compartment', 79.99, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62', 'UNISEX', 3, false, true, CURRENT_TIMESTAMP),
('Adidas Training Gym Bag', 'adidas-training-gym-bag', 'Spacious gym duffle bag', 54.99, 'https://images.unsplash.com/photo-1491637639811-60e2756cc1c7', 'UNISEX', 3, false, true, CURRENT_TIMESTAMP),
('Nike Elite Crew Socks', 'nike-elite-crew-socks', 'Cushioned athletic socks', 18.99, 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82', 'UNISEX', 3, false, true, CURRENT_TIMESTAMP);

-- ================================================
-- Sample Product Variants
-- ================================================
-- Nike Air Zoom Pegasus 40 (Product ID 1)
INSERT INTO product_variants (product_id, size, color, stock) VALUES
(1, 'US 8', 'Black', 25),
(1, 'US 8', 'White', 30),
(1, 'US 9', 'Black', 20),
(1, 'US 9', 'White', 15),
(1, 'US 10', 'Black', 18),
(1, 'US 10', 'White', 22),
(1, 'US 11', 'Black', 12),
(1, 'US 11', 'White', 10);

-- Adidas Ultraboost 23 (Product ID 2)
INSERT INTO product_variants (product_id, size, color, stock) VALUES
(2, 'US 8', 'Core Black', 15),
(2, 'US 8', 'Cloud White', 20),
(2, 'US 9', 'Core Black', 18),
(2, 'US 9', 'Cloud White', 25),
(2, 'US 10', 'Core Black', 22),
(2, 'US 10', 'Cloud White', 17),
(2, 'US 11', 'Core Black', 10),
(2, 'US 11', 'Cloud White', 12);

-- Nike LeBron XX (Product ID 3)
INSERT INTO product_variants (product_id, size, color, stock) VALUES
(3, 'US 9', 'Black/Gold', 8),
(3, 'US 9', 'White/Blue', 10),
(3, 'US 10', 'Black/Gold', 12),
(3, 'US 10', 'White/Blue', 15),
(3, 'US 11', 'Black/Gold', 7),
(3, 'US 11', 'White/Blue', 9),
(3, 'US 12', 'Black/Gold', 5),
(3, 'US 12', 'White/Blue', 6);

-- Nike Dri-FIT Training Top (Product ID 7)
INSERT INTO product_variants (product_id, size, color, stock) VALUES
(7, 'S', 'Black', 30),
(7, 'M', 'Black', 40),
(7, 'L', 'Black', 35),
(7, 'XL', 'Black', 25),
(7, 'S', 'Navy', 20),
(7, 'M', 'Navy', 30),
(7, 'L', 'Navy', 25),
(7, 'XL', 'Navy', 15);

-- Adidas Essentials Hoodie (Product ID 8)
INSERT INTO product_variants (product_id, size, color, stock) VALUES
(8, 'S', 'Grey', 25),
(8, 'M', 'Grey', 35),
(8, 'L', 'Grey', 40),
(8, 'XL', 'Grey', 30),
(8, 'S', 'Black', 20),
(8, 'M', 'Black', 30),
(8, 'L', 'Black', 35),
(8, 'XL', 'Black', 25);

-- ================================================
-- Sample Promotions
-- ================================================
INSERT INTO promotions (code, discount_percent, valid_from, valid_until, active) VALUES
('WELCOME10', 10.00, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '30 days', true),
('SPORT20', 20.00, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '7 days', true),
('SUMMER25', 25.00, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '90 days', true);

-- ================================================
-- Sample Store Settings
-- ================================================
INSERT INTO store_settings (setting_key, setting_value, updated_at) VALUES
('store_name', 'NANN SportStore', CURRENT_TIMESTAMP),
('store_email', 'hello@sportstore.com', CURRENT_TIMESTAMP),
('store_phone', '+855 12 345 678', CURRENT_TIMESTAMP),
('currency', 'USD', CURRENT_TIMESTAMP),
('tax_rate', '0.10', CURRENT_TIMESTAMP),
('shipping_flat_rate', '5.00', CURRENT_TIMESTAMP),
('free_shipping_threshold', '100.00', CURRENT_TIMESTAMP);

-- ================================================
-- Sample Content Blocks
-- ================================================
INSERT INTO content_blocks (key, title, content, active) VALUES
('hero_banner', 'Never Stop Moving', 'From the track to the street - NANN sportswear', true),
('promotion_banner', 'Up to 50% OFF Sale', 'Limited time offer on selected items', true),
('footer_about', 'About NANN', 'Your trusted partner for quality sportswear in Cambodia', true);

-- ================================================
-- Data Summary
-- ================================================
-- Users: 3 (1 admin, 2 customers)
-- Categories: 7
-- Products: 13
-- Product Variants: ~50
-- Promotions: 3
-- Settings: 7
-- Content Blocks: 3
