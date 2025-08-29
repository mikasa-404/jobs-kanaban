const express = require('express');
const router = express.Router();
const jobController = require('../controllers/jobController');
const { validateJob, validateMoveJob, handleValidationErrors } = require('../middleware/validation');
const { authenticateUser } = require('../middleware/auth');

// Create a new job (requires auth)
router.post('/', authenticateUser, validateJob, handleValidationErrors, jobController.createJob);

// Get job by ID (requires auth - to check ownership)
router.get('/:jobId', authenticateUser, jobController.getJobById);

// Get all jobs for board view (requires auth)
router.get('/board/view', authenticateUser, jobController.getJobsForBoard);

// Update job (requires auth)
router.put('/:jobId', authenticateUser, validateJob, handleValidationErrors, jobController.updateJob);

// Move job to different status (requires auth)
router.patch('/:jobId/move', authenticateUser, validateMoveJob, handleValidationErrors, jobController.moveJob);

// Delete job (requires auth)
router.delete('/:jobId', authenticateUser, jobController.deleteJob);

// Get jobs by status (requires auth)
router.get('/status/:status', authenticateUser, jobController.getJobsByStatus);

module.exports = router;
