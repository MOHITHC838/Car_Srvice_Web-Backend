const express = require('express');
const router = express.Router();
const {
  submitFeedback,
  getAllFeedbacks,
  toggleApproval,
  deleteFeedback
} = require('../controllers/feedbackController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// Public routes
router.post('/', submitFeedback);
router.get('/', getAllFeedbacks);

// Admin routes (protected)
router.patch('/:id/approval', authMiddleware, adminMiddleware, toggleApproval);
router.delete('/:id', authMiddleware, adminMiddleware, deleteFeedback);

module.exports = router;