const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./backend/routes/auth');
const productRoutes = require('./backend/routes/products');
const stockRoutes = require('./backend/routes/stock');
const exportRoutes = require('./backend/routes/export');
const adminRoutes = require('./backend/routes/admin');
const configRoutes = require('./backend/routes/config');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, 'frontend')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/stock', stockRoutes);
app.use('/api/export', exportRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/config', configRoutes);

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// Database Check & Admin Init
async function checkDatabase() {
  const User = require('./backend/models/User');
  try {
    // 1. Check if we can access the users table
    // We try to find a user that definitely doesn't exist just to test the table connection
    const { error } = await require('./backend/config/supabase')
      .from('users')
      .select('count', { count: 'exact', head: true });

    if (error && error.code === 'PGRST205') {
      console.error('\n\x1b[31m%s\x1b[0m', '🚨 CRITICAL: Database tables are missing!');
      console.error('\x1b[33m%s\x1b[0m', '   Please run the SQL in MANUAL_DB_SETUP.sql in your Supabase SQL Editor.\n');
      return;
    }

    // 2. Check/Create Admin
    const admin = await User.findByUsername('admin');
    if (!admin) {
      console.log('⚡ Admin user not found. Creating default admin...');
      await User.create({
        username: 'admin',
        password: 'admin123',
        role: 'admin'
      });
      console.log('✅ Default admin created: admin / admin123');
    } else {
      console.log('✅ Admin user verified.');
    }
  } catch (err) {
    console.error('❌ Database check failed:', err.message);
  }
}

app.listen(PORT, '127.0.0.1', async () => {
  console.log(`Server running on http://localhost:${PORT}`);
  await checkDatabase();
});
