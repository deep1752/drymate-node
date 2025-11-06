// Simple API test script
const axios = require('axios');

const BASE_URL = 'http://localhost:8000';

async function testAPI() {
    try {
        console.log('🧪 Testing API endpoints...\n');

        // Test root endpoint
        console.log('1. Testing root endpoint...');
        const rootResponse = await axios.get(BASE_URL);
        console.log('✅ Root endpoint:', rootResponse.data.message);

        // Test user registration
        console.log('\n2. Testing user registration...');
        const registerData = {
            firstName: 'Test',
            lastName: 'User',
            email: 'test@example.com',
            password: 'password123',
            mobile: '1234567890'
        };

        try {
            const registerResponse = await axios.post(`${BASE_URL}/auth/register`, registerData);
            console.log('✅ User registration successful');

            // Test login
            console.log('\n3. Testing user login...');
            const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
                email: registerData.email,
                password: registerData.password
            });
            console.log('✅ User login successful');

            const token = loginResponse.data.token;

            // Test protected route
            console.log('\n4. Testing protected route...');
            const profileResponse = await axios.get(`${BASE_URL}/users/profile`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            console.log('✅ Protected route access successful');

        } catch (error) {
            if (error.response?.status === 400 && error.response?.data?.message?.includes('already exists')) {
                console.log('ℹ️ User already exists, testing login...');

                const loginResponse = await axios.post(`${BASE_URL}/auth/login`, {
                    email: registerData.email,
                    password: registerData.password
                });
                console.log('✅ User login successful');
            } else {
                throw error;
            }
        }

        // Test public endpoints
        console.log('\n5. Testing public endpoints...');

        const productsResponse = await axios.get(`${BASE_URL}/product/get_all`);
        console.log('✅ Products endpoint accessible');

        const trainersResponse = await axios.get(`${BASE_URL}/trainer/get_all`);
        console.log('✅ Trainers endpoint accessible');

        const slidersResponse = await axios.get(`${BASE_URL}/slider/get`);
        console.log('✅ Sliders endpoint accessible');

        console.log('\n🎉 All tests passed! API is working correctly.');

    } catch (error) {
        console.error('❌ Test failed:', error.response?.data || error.message);
    }
}

// Run tests if this file is executed directly
if (require.main === module) {
    testAPI();
}

module.exports = testAPI;