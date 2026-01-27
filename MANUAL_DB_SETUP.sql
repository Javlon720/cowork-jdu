-- RUN THIS SQL IN SUPABASE SQL EDITOR (https://supabase.com/dashboard/project/eogdmpfpzvdotjsrnbsd/sql)

-- 1. Create Users Table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'user',
  full_name VARCHAR(100),
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Create Products Table
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) DEFAULT 'Uncategorized',
  price DECIMAL(10, 2) NOT NULL,
  stock INTEGER DEFAULT 0,
  min_limit INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Create Stock Entries Table
CREATE TABLE IF NOT EXISTS stock_entries (
  id SERIAL PRIMARY KEY,
  product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  type VARCHAR(10) NOT NULL CHECK (type IN ('in', 'out')),
  comment TEXT,
  date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Create Default Admin User (admin / admin123)
-- This uses a pre-generated bcrypt hash for 'admin123'
INSERT INTO users (username, password, role)
VALUES ('admin', '$2a$10$u1F8u6tNjV6xP/PjivohPuwml7hebsv7Ldd0LP3OTFl.eDsuZuRAa', 'admin')
ON CONFLICT (username) DO NOTHING;

-- 5. Helper View for Stock Alerts (Optional but helpful)
-- CREATE OR REPLACE VIEW low_stock_products AS
-- SELECT * FROM products WHERE stock <= min_limit;
