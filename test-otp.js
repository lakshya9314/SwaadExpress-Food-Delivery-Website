const axios = require('axios');

async function testOtp() {
  try {
    const res = await axios.post('http://localhost:8000/api/auth/send-otp', {
      email: 'test@example.com'
    });
    console.log('SUCCESS:', res.data);
  } catch (error) {
    if (error.response) {
      console.log('SERVER RESPONDED WITH ERROR:', error.response.status, error.response.data);
    } else {
      console.log('NETWORK/CRASH ERROR:', error.message);
    }
  }
}

testOtp();
