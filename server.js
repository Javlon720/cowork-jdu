const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const authRoutes = require('./backend/routes/auth');
const productRoutes = require('./backend/routes/products');
const stockRoutes = require('./backend/routes/stock');
const exportRoutes = require('./backend/routes/export');
const adminRoutes = require('./backend/routes/admin');
const configRoutes = require('./backend/routes/config');
const profileRoutes = require('./backend/routes/profile');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true, limit: '5mb' }));

app.use(express.static(path.join(__dirname, 'frontend')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/stock', stockRoutes);
app.use('/api/export', exportRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/config', configRoutes);
app.use('/api/profile', profileRoutes);

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

async function checkDatabase() {
  const User = require('./backend/models/User');
  try {
    const { error } = await require('./backend/config/supabase')
      .from('users')
      .select('count', { count: 'exact', head: true });

    if (error && error.code === 'PGRST205') {
      console.error('\n\x1b[31m%s\x1b[0m', '🚨 CRITICAL: Database tables are missing!');
      return;
    }

    const admin = await User.findByUsername('admin');
    if (!admin) {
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
  console.log(`Server running on http://127.0.0.1:${PORT}`);
  await checkDatabase();
});
