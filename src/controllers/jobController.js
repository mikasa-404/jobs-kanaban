const Job = require('../models/Job');

// Create a new job
const createJob = async (req, res) => {
  try {
    // Use authenticated user's UID
    const userId = req.user.uid;
    
    const jobData = {
      ...req.body,
      userId: userId
    };

    const job = await Job.create(jobData);
    
    res.status(201).json({
      success: true,
      message: 'Job created successfully',
      data: job
    });
  } catch (error) {
    console.error('Error in createJob:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create job',
      error: error.message
    });
  }
};

// Get job by ID
const getJobById = async (req, res) => {
  try {
    const { jobId } = req.params;
    const job = await Job.getById(jobId);
    
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    res.status(200).json({
      success: true,
      data: job
    });
  } catch (error) {
    console.error('Error in getJobById:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get job',
      error: error.message
    });
  }
};

// Get all jobs for board view
const getJobsForBoard = async (req, res) => {
  try {
    // Use authenticated user's UID
    const userId = req.user.uid;
    const jobs = await Job.getJobsByUser(userId);
    
    // Group jobs by status for easier frontend consumption
    const boardData = {
      saved: [],
      applied: [],
      interviewing: [],
      offer: [],
      rejected: []
    };

    jobs.forEach(job => {
      if (boardData[job.status]) {
        boardData[job.status].push(job);
      }
    });

    res.status(200).json({
      success: true,
      data: boardData,
      totalJobs: jobs.length
    });
  } catch (error) {
    console.error('Error in getJobsForBoard:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get jobs for board',
      error: error.message
    });
  }
};

// Update job
const updateJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const updateData = req.body;
    const userId = req.user.uid;
    
    const job = await Job.getById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check if user owns this job
    if (job.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only update your own jobs.'
      });
    }

    const updatedJob = await job.update(updateData);
    
    res.status(200).json({
      success: true,
      message: 'Job updated successfully',
      data: updatedJob
    });
  } catch (error) {
    console.error('Error in updateJob:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update job',
      error: error.message
    });
  }
};

// Move job to different status
const moveJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { status } = req.body;
    const userId = req.user.uid;
    
    console.log('Moving job:', jobId, 'to status:', status);
    
    const job = await Job.getById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check if user owns this job
    if (job.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only move your own jobs.'
      });
    }

    console.log('Job found:', job.id, job.jobTitle);
    
    const updatedJob = await job.moveToStatus(status);
    
    res.status(200).json({
      success: true,
      message: 'Job moved successfully',
      data: updatedJob
    });
  } catch (error) {
    console.error('Error in moveJob:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to move job',
      error: error.message
    });
  }
};

// Delete job
const deleteJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const userId = req.user.uid;
    
    const job = await Job.getById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check if user owns this job
    if (job.userId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only delete your own jobs.'
      });
    }

    await job.delete();
    
    res.status(200).json({
      success: true,
      message: 'Job deleted successfully'
    });
  } catch (error) {
    console.error('Error in deleteJob:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete job',
      error: error.message
    });
  }
};

// Get jobs by status
const getJobsByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    // Use authenticated user's UID
    const userId = req.user.uid;
    
    const jobs = await Job.getJobsByStatus(userId, status);
    
    res.status(200).json({
      success: true,
      data: jobs,
      count: jobs.length
    });
  } catch (error) {
    console.error('Error in getJobsByStatus:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get jobs by status',
      error: error.message
    });
  }
};

module.exports = {
  createJob,
  getJobById,
  getJobsForBoard,
  updateJob,
  moveJob,
  deleteJob,
  getJobsByStatus
};
