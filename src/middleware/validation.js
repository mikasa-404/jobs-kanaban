const { body, validationResult } = require('express-validator');

// Validation rules for creating/updating a job
const validateJob = [
  body('jobTitle')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Job title is required and must be between 1 and 100 characters'),
  
  body('companyName')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Company name is required and must be between 1 and 100 characters'),
  
  body('jobUrl')
    .optional()
    .isURL()
    .withMessage('Job URL must be a valid URL'),
  
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must be less than 1000 characters'),
  
  body('status')
    .optional()
    .isIn(['saved', 'applied', 'interviewing', 'offer', 'rejected'])
    .withMessage('Status must be one of: saved, applied, interviewing, offer, rejected'),
  
  body('tags')
    .optional()
    .isArray()
    .withMessage('Tags must be an array'),
  
  body('tags.*')
    .optional()
    .isString()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Each tag must be a string with maximum 50 characters'),
  
  body('location')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Location must be less than 100 characters'),
  
  body('userId')
    .optional()
    .isString()
    .withMessage('User ID must be a string')
];

// Validation rules for moving a job
const validateMoveJob = [
  body('status')
    .isIn(['saved', 'applied', 'interviewing', 'offer', 'rejected'])
    .withMessage('Status must be one of: saved, applied, interviewing, offer, rejected')
];

// Middleware to check for validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array()
    });
  }
  next();
};

module.exports = {
  validateJob,
  validateMoveJob,
  handleValidationErrors
};
