// test-endpoints.js
const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testEndpoints() {
  console.log('🧪 Testing Contact, Feedback, Gallery endpoints...\n');

  try {
    // 1. Test contact endpoint
    console.log('1. Testing contact endpoint...');
    const contactData = {
      name: 'John Doe',
      email: 'john@test.com',
      phone: '1234567890',
      carModel: 'Tesla Model 3',
      subject: 'general',
      message: 'Test contact message'
    };

    try {
      const contactRes = await axios.post(`${API_URL}/contact`, contactData);
      console.log('✅ Contact submitted:', contactRes.data.message);
      console.log('   Contact ID:', contactRes.data.contactId);
    } catch (contactErr) {
      console.log('❌ Contact failed:', contactErr.response?.data || contactErr.message);
    }

    // 2. Test feedback endpoint
    console.log('\n2. Testing feedback endpoint...');
    const feedbackData = {
      name: 'Jane Smith',
      email: 'jane@test.com',
      rating: 5,
      message: 'Excellent service!',
      service: 'Custom Wrap Installation'
    };

    try {
      const feedbackRes = await axios.post(`${API_URL}/feedback`, feedbackData);
      console.log('✅ Feedback submitted:', feedbackRes.data.message);
    } catch (feedbackErr) {
      console.log('❌ Feedback failed:', feedbackErr.response?.data || feedbackErr.message);
    }

    // 3. Test GET endpoints to see existing data
    console.log('\n3. Checking existing data...');
    
    const contacts = await axios.get(`${API_URL}/contact`);
    console.log('📞 Contacts count:', contacts.data.count || 0);
    
    const feedbacks = await axios.get(`${API_URL}/feedback`);
    console.log('💬 Feedbacks count:', feedbacks.data.count || 0);
    
    const gallery = await axios.get(`${API_URL}/gallery`);
    console.log('🖼️ Gallery items count:', gallery.data.count || 0);

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

testEndpoints();