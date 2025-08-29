// Get user profile
const getUserProfile = async (req, res) => {
  try {
    const user = req.user;
    
    res.status(200).json({
      success: true,
      data: {
        uid: user.uid,
        email: user.email,
        name: user.name,
        createdAt: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Error in getUserProfile:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get user profile',
      error: error.message
    });
  }
};

// Get user statistics
const getUserStats = async (req, res) => {
  try {
    const userId = req.user.uid;
    
    // Import Job model here to avoid circular dependency
    const Job = require('../models/Job');
    
    // Get all jobs for the user
    const allJobs = await Job.getJobsByUser(userId);
    
    // Calculate statistics
    const stats = {
      totalJobs: allJobs.length,
      saved: allJobs.filter(job => job.status === 'saved').length,
      applied: allJobs.filter(job => job.status === 'applied').length,
      interviewing: allJobs.filter(job => job.status === 'interviewing').length,
      offer: allJobs.filter(job => job.status === 'offer').length,
      rejected: allJobs.filter(job => job.status === 'rejected').length,
      recentActivity: allJobs
        .sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated))
        .slice(0, 5)
        .map(job => ({
          id: job.id,
          jobTitle: job.jobTitle,
          companyName: job.companyName,
          status: job.status,
          lastUpdated: job.lastUpdated
        }))
    };
    
    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Error in getUserStats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get user statistics',
      error: error.message
    });
  }
};

module.exports = {
  getUserProfile,
  getUserStats
};
