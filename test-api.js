const axios = require('axios');

const BASE_URL = 'http://localhost:3000/api';
const TEST_USER_ID = 'test-user-123';

// Test data
const testJob = {
  jobTitle: "Full Stack Developer",
  companyName: "Tech Startup Inc",
  jobUrl: "https://example.com/job/123",
  description: "We are looking for a talented full stack developer...",
  status: "saved",
  tags: ["React", "Node.js", "MongoDB"],
  location: "Remote",
  userId: TEST_USER_ID
};

async function testAPI() {
  console.log('🧪 Testing Kanban Board API...\n');

  try {
    // Test 1: Health Check
    console.log('1. Testing Health Check...');
    const healthResponse = await axios.get('http://localhost:3000/health');
    console.log('✅ Health Check:', healthResponse.data.message);
    console.log('');

    // Test 2: Create Job
    console.log('2. Testing Create Job...');
    const createResponse = await axios.post(`${BASE_URL}/jobs`, testJob);
    const createdJob = createResponse.data.data;
    console.log('✅ Job Created:', createdJob.jobTitle, 'at', createdJob.companyName);
    console.log('');

    // Test 3: Get Job by ID
    console.log('3. Testing Get Job by ID...');
    const getJobResponse = await axios.get(`${BASE_URL}/jobs/${createdJob.id}`);
    console.log('✅ Job Retrieved:', getJobResponse.data.data.jobTitle);
    console.log('');

    // Test 4: Get Board View
    console.log('4. Testing Board View...');
    const boardResponse = await axios.get(`${BASE_URL}/jobs/board/view?userId=${TEST_USER_ID}`);
    console.log('✅ Board Data Retrieved:');
    console.log('   - Total Jobs:', boardResponse.data.totalJobs);
    console.log('   - Saved Jobs:', boardResponse.data.data.saved.length);
    console.log('   - Applied Jobs:', boardResponse.data.data.applied.length);
    console.log('   - Interviewing Jobs:', boardResponse.data.data.interviewing.length);
    console.log('   - Offer Jobs:', boardResponse.data.data.offer.length);
    console.log('   - Rejected Jobs:', boardResponse.data.data.rejected.length);
    console.log('');

    // Test 5: Move Job Status
    console.log('5. Testing Move Job...');
    const moveResponse = await axios.patch(`${BASE_URL}/jobs/${createdJob.id}/move`, {
      status: 'applied'
    });
    console.log('✅ Job Moved to:', moveResponse.data.data.status);
    console.log('');

    // Test 6: Update Job
    console.log('6. Testing Update Job...');
    const updateResponse = await axios.put(`${BASE_URL}/jobs/${createdJob.id}`, {
      ...testJob,
      description: 'Updated job description...',
      tags: ['React', 'Node.js', 'MongoDB', 'TypeScript']
    });
    console.log('✅ Job Updated:', updateResponse.data.data.description.substring(0, 30) + '...');
    console.log('');

    // Test 7: Get Jobs by Status
    console.log('7. Testing Get Jobs by Status...');
    const statusResponse = await axios.get(`${BASE_URL}/jobs/status/applied?userId=${TEST_USER_ID}`);
    console.log('✅ Applied Jobs Count:', statusResponse.data.count);
    console.log('');

    // Test 8: Delete Job
    console.log('8. Testing Delete Job...');
    const deleteResponse = await axios.delete(`${BASE_URL}/jobs/${createdJob.id}`);
    console.log('✅ Job Deleted:', deleteResponse.data.message);
    console.log('');

    console.log('🎉 All API tests passed successfully!');
    console.log('🚀 Your Kanban Board Backend is working perfectly!');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
    console.log('');
    console.log('💡 Make sure:');
    console.log('   1. The server is running (npm run dev)');
    console.log('   2. Firebase is properly configured');
    console.log('   3. Environment variables are set correctly');
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  testAPI();
}

module.exports = { testAPI };
