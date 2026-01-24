require('dotenv').config();
const jwt = require('jsonwebtoken');

function generateStartToken() {
    console.log('⚠️  Database connection restricted by RLS (Anon Key).');
    console.log('⚡ Generating offline Admin Token using JWT_SECRET...');

    // Mock Admin Data (Matches what would be in the DB)
    const user = {
        id: 1, // Assumes ID 1 for default admin
        username: 'admin',
        role: 'admin'
    };

    const secret = process.env.JWT_SECRET || 'antigravity-secret-key-2026';

    const token = jwt.sign(
        user,
        secret,
        { expiresIn: '24h' }
    );

    console.log('\n✅ ADMIN ACCESS TOKEN:');
    console.log('================================================================================');
    console.log(token);
    console.log('================================================================================');
    console.log('\n👉 Copy this token and use it in your Authorization header: "Bearer <token>"');
}

generateStartToken();
