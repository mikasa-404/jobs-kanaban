const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticateUser } = require('../middleware/auth');

// Get user profile (requires auth)
router.get('/profile', authenticateUser, userController.getUserProfile);

// Get user statistics (requires auth)
router.get('/stats', authenticateUser, userController.getUserStats);

module.exports = router;
