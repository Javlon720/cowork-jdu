const { Pool } = require('pg');
require('dotenv').config();

// Online database uchun connection string yoki individual parametrlar
let poolConfig;

// Agar DATABASE_URL mavjud bo'lsa (connection string), uni ishlatamiz
if (process.env.DATABASE_URL) {
  poolConfig = {
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false
  };
} else {
  // Individual parametrlar
  poolConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'warego',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false
  };
}

/*
// PG Pool disabled in favor of Supabase Client (backend/config/supabase.js)
// const pool = new Pool(poolConfig);

// pool.on('error', (err) => {
//   console.error('Unexpected error on idle client', err);
//   process.exit(-1);
// });

// // Connection test
// pool.query('SELECT NOW()')
//   .then(() => {
//     console.log('✅ Database connected successfully!');
//     console.log(`📊 Database: ${poolConfig.database || 'from connection string'}`);
//   })
//   .catch((err) => {
//     console.error('❌ Database connection error:', err.message);
//   });

// module.exports = pool;
*/
module.exports = {}; // Export empty object to prevent require crashes if still referenced somewhere inadvertently

