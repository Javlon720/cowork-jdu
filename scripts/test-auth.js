const axios = require('axios');
require('dotenv').config();

const API_URL = `http://localhost:${process.env.PORT || 3000}/api`;

async function testAuth() {
    console.log('🧪 Testing Authentication...');

    try {
        // 1. Login
        console.log('🔹 Attempting Login...');
        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            username: 'admin',
            password: 'admin123'
        });

        if (loginRes.data.token) {
            console.log('✅ Login Successful. Token received.');
        } else {
            console.log('❌ Login Failed. No token.');
            return;
        }

        const token = loginRes.data.token;

        // 2. Access Protected Route (Products)
        console.log('🔹 Accessing Protected Route (Products)...');
        const productsRes = await axios.get(`${API_URL}/products`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (productsRes.status === 200) {
            console.log('✅ Protected Route Accessed.');
        }

        // 3. Admin Access
        console.log('🔹 Accessing Admin Route (Users)...');
        const adminRes = await axios.get(`${API_URL}/admin/users`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (adminRes.status === 200) {
            console.log('✅ Admin Route Accessed.');
        }

        console.log('🎉 Auth Tests Passed!');
    } catch (error) {
        console.error('❌ Auth Test Failed:', error.response ? error.response.data : error.message);
    }
}

testAuth();
