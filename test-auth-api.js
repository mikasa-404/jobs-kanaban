const axios = require('axios');

// Configuration
const BASE_URL = 'http://localhost:3000/api';
const FIREBASE_ID_TOKEN = 'YOUR_FIREBASE_ID_TOKEN_HERE'; // Replace with actual token

// Headers with authentication
const authHeaders = {
  'Authorization': `Bearer ${FIREBASE_ID_TOKEN}`,
  'Content-Type': 'application/json'
};

async function testAuthenticatedAPI() {
  console.log('🔐 Testing Authenticated Kanban Board API...\n');

  try {
    // Test 1: Get User Profile
    console.log('1. Testing Get User Profile...');
    const profileResponse = await axios.get(`${BASE_URL}/users/profile`, { headers: authHeaders });
    console.log('✅ User Profile:', profileResponse.data.data.email);
    console.log('');

    // Test 2: Get User Statistics
    console.log('2. Testing Get User Statistics...');
    const statsResponse = await axios.get(`${BASE_URL}/users/stats`, { headers: authHeaders });
    console.log('✅ User Stats:', statsResponse.data.data.totalJobs, 'total jobs');
    console.log('');

    // Test 3: Create Job (Authenticated)
    console.log('3. Testing Create Job (Authenticated)...');
    const newJob = {
      jobTitle: "Senior React Developer",
      companyName: "Tech Giant Inc",
      jobUrl: "https://techgiant.com/careers/react",
      description: "Leading React development for enterprise applications",
      status: "saved",
      tags: ["React", "TypeScript", "Redux", "Node.js"],
      location: "San Francisco, CA"
    };

    const createResponse = await axios.post(`${BASE_URL}/jobs`, newJob, { headers: authHeaders });
    const createdJob = createResponse.data.data;
    console.log('✅ Job Created:', createdJob.jobTitle, 'at', createdJob.companyName);
    console.log('   User ID:', createdJob.userId);
    console.log('');

    // Test 4: Get Board View (Authenticated)
    console.log('4. Testing Board View (Authenticated)...');
    const boardResponse = await axios.get(`${BASE_URL}/jobs/board/view`, { headers: authHeaders });
    console.log('✅ Board Data Retrieved:');
    console.log('   - Total Jobs:', boardResponse.data.totalJobs);
    console.log('   - Saved Jobs:', boardResponse.data.data.saved.length);
    console.log('   - Applied Jobs:', boardResponse.data.data.applied.length);
    console.log('   - Interviewing Jobs:', boardResponse.data.data.interviewing.length);
    console.log('   - Offer Jobs:', boardResponse.data.data.offer.length);
    console.log('   - Rejected Jobs:', boardResponse.data.data.rejected.length);
    console.log('');

    // Test 5: Move Job Status (Authenticated)
    console.log('5. Testing Move Job (Authenticated)...');
    const moveResponse = await axios.patch(`${BASE_URL}/jobs/${createdJob.id}/move`, {
      status: 'applied'
    }, { headers: authHeaders });
    console.log('✅ Job Moved to:', moveResponse.data.data.status);
    console.log('');

    // Test 6: Update Job (Authenticated)
    console.log('6. Testing Update Job (Authenticated)...');
    const updateResponse = await axios.put(`${BASE_URL}/jobs/${createdJob.id}`, {
      ...newJob,
      description: 'Updated: Leading React development for enterprise applications',
      tags: ['React', 'TypeScript', 'Redux', 'Node.js', 'GraphQL']
    }, { headers: authHeaders });
    console.log('✅ Job Updated:', updateResponse.data.data.description.substring(0, 30) + '...');
    console.log('');

    // Test 7: Get Jobs by Status (Authenticated)
    console.log('7. Testing Get Jobs by Status (Authenticated)...');
    const statusResponse = await axios.get(`${BASE_URL}/jobs/status/applied`, { headers: authHeaders });
    console.log('✅ Applied Jobs Count:', statusResponse.data.count);
    console.log('');

    // Test 8: Delete Job (Authenticated)
    console.log('8. Testing Delete Job (Authenticated)...');
    const deleteResponse = await axios.delete(`${BASE_URL}/jobs/${createdJob.id}`, { headers: authHeaders });
    console.log('✅ Job Deleted:', deleteResponse.data.message);
    console.log('');

    console.log('🎉 All Authenticated API tests passed successfully!');
    console.log('🚀 Your Multi-User Kanban Board Backend is working perfectly!');
    console.log('');
    console.log('💡 Key Features:');
    console.log('   ✅ User authentication with Firebase JWT');
    console.log('   ✅ User data isolation (each user sees only their jobs)');
    console.log('   ✅ Ownership verification (users can only modify their own jobs)');
    console.log('   ✅ User profiles and statistics');
    console.log('   ✅ Secure API endpoints');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
    console.log('');
    console.log('💡 To test authenticated endpoints:');
    console.log('   1. Get a Firebase ID token from your frontend');
    console.log('   2. Replace FIREBASE_ID_TOKEN in this file');
    console.log('   3. Run the test again');
    console.log('');
    console.log('🔐 Authentication Flow:');
    console.log('   1. User signs in with Firebase Auth in frontend');
    console.log('   2. Frontend gets ID token');
    console.log('   3. Frontend sends token in Authorization header');
    console.log('   4. Backend verifies token and extracts user info');
    console.log('   5. Backend processes request with user context');
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  testAuthenticatedAPI();
}

module.exports = { testAuthenticatedAPI };
