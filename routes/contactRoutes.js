const express = require('express');
const router = express.Router();
const {
  submitContact,
  getAllContacts,
  markAsRead,
  addNote
} = require('../controllers/contactController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

// Public routes
router.post('/', submitContact);

// Admin routes (protected)
router.get('/', authMiddleware, adminMiddleware, getAllContacts);
router.patch('/:id/read', authMiddleware, adminMiddleware, markAsRead);
router.patch('/:id/note', authMiddleware, adminMiddleware, addNote);

module.exports = router;