require('dotenv').config();
const { Client } = require('pg');
const bcrypt = require('bcryptjs');

async function initDatabase() {
    const connectionString = process.env.DATABASE_URL;

    if (!connectionString) {
        console.error('❌ Error: DATABASE_URL is not defined in .env');
        console.error('   Please ensure you have a connection string like: postgresql://postgres:[PASSWORD]@[HOST]:[PORT]/postgres');
        process.exit(1);
    }

    const client = new Client({
        connectionString: connectionString,
        ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
    });

    try {
        console.log('🔌 Connecting to database...');
        await client.connect();
        console.log('✅ Connected.');

        // 1. Create Users Table
        console.log('🔨 Creating/Verifying "users" table...');
        await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(20) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // 2. Create Products Table
        console.log('🔨 Creating/Verifying "products" table...');
        await client.query(`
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
    `);

        // 3. Create Stock Entries Table
        console.log('🔨 Creating/Verifying "stock_entries" table...');
        await client.query(`
      CREATE TABLE IF NOT EXISTS stock_entries (
        id SERIAL PRIMARY KEY,
        product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
        quantity INTEGER NOT NULL,
        type VARCHAR(10) NOT NULL CHECK (type IN ('in', 'out')),
        comment TEXT,
        date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

        // 4. Seed Default Admin
        console.log('🌱 Seeding Default Admin...');
        const adminUsername = 'admin';
        const adminPassword = 'admin123';
        const hashedPassword = await bcrypt.hash(adminPassword, 10);

        // Check if admin exists
        const userCheck = await client.query('SELECT * FROM users WHERE username = $1', [adminUsername]);

        if (userCheck.rows.length === 0) {
            await client.query(`
        INSERT INTO users (username, password, role)
        VALUES ($1, $2, 'admin')
      `, [adminUsername, hashedPassword]);
            console.log(`✅ Admin user created: ${adminUsername} / ${adminPassword}`);
        } else {
            console.log('ℹ️  Admin user already exists. Skipping creation.');
        }

        console.log('🎉 Database initialization complete!');
    } catch (error) {
        console.error('❌ Database Initialization Failed:', error.message);
        if (error.message.includes('password authentication failed')) {
            console.error('   👉 Tip: Check if your DATABASE_URL password is correct. (It should NOT be the Supabase API Key)');
        }
    } finally {
        await client.end();
    }
}

initDatabase();
