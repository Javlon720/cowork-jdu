const User = require('../backend/models/User');
require('dotenv').config();

async function seedAdmin() {
    try {
        console.log('🌱 Seeding Admin User...');

        // Check if admin exists
        const existingAdmin = await User.findByUsername('admin');
        if (existingAdmin) {
            console.log('✅ Admin user already exists.');
            process.exit(0);
        }

        // Create admin
        await User.create({
            username: 'admin',
            password: 'admin123',
            role: 'admin'
        });

        console.log('✅ Admin user created successfully!');
        console.log('Username: admin');
        console.log('Password: admin123');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating admin:', error);
        process.exit(1);
    }
}

seedAdmin();
