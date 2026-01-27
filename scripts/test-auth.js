const axios = require('axios');
require('dotenv').config();

const API_URL = `http://127.0.0.1:3001/api`;

async function testAuth() {
    console.log('🧪 Testing Authentication...');

    try {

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

        console.log('🔹 Accessing Protected Route (Products)...');
        const productsRes = await axios.get(`${API_URL}/products`, {
            headers: { Authorization: `Bearer ${token}` }
        });

        if (productsRes.status === 200) {
            console.log('✅ Protected Route Accessed.');
        }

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
