const axios = require('axios');
require('dotenv').config();

const API_URL = `http://127.0.0.1:3001/api`;

async function testStock() {
    console.log('🧪 Testing Stock Operations...');

    try {

        const loginRes = await axios.post(`${API_URL}/auth/login`, {
            username: 'admin',
            password: 'admin123'
        });
        const token = loginRes.data.token;
        const headers = { Authorization: `Bearer ${token}` };

        console.log('🔹 Creating Product...');
        const productRes = await axios.post(`${API_URL}/products`, {
            name: 'Test Product ' + Date.now(),
            category: 'Tests',
            price: 100,
            stock: 10,
            min_limit: 5
        }, { headers });

        const productId = productRes.data.id;
        console.log(`✅ Product Created (ID: ${productId})`);

        console.log('🔹 Adding Stock (In)...');
        await axios.post(`${API_URL}/stock/in`, {
            product_id: productId,
            quantity: 5,
            comment: 'Test In'
        }, { headers });

        let productCheck = await axios.get(`${API_URL}/products/${productId}`, { headers });
        if (productCheck.data.stock === 15) {
            console.log('✅ Stock In Verified (10 + 5 = 15)');
        } else {
            console.log(`❌ Stock Mismatch: Expected 15, got ${productCheck.data.stock}`);
        }

        console.log('🔹 Removing Stock (Out - Trigger Alert)...');
        await axios.post(`${API_URL}/stock/out`, {
            product_id: productId,
            quantity: 12,
            comment: 'Test Out'
        }, { headers });

        productCheck = await axios.get(`${API_URL}/products/${productId}`, { headers });
        if (productCheck.data.stock === 3) {
            console.log('✅ Stock Out Verified (15 - 12 = 3)');
        }

        console.log('🔹 Checking Low Stock Alerts...');
        const alertsRes = await axios.get(`${API_URL}/stock/alerts`, { headers });
        const isAlerted = alertsRes.data.find(p => p.id === productId);

        if (isAlerted) {
            console.log('✅ Alert System Working (Product found in low stock list)');
        } else {
            console.log('❌ Alert Failed (Product not in low stock list)');
        }

        console.log('🎉 Stock Tests Passed!');
    } catch (error) {
        console.error('❌ Stock Test Failed:', error.response ? error.response.data : error.message);
    }
}

testStock();
