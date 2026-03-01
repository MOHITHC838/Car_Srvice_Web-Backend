const express = require('express');
const router = express.Router();
const { 
  login, 
  getProfile, 
  logout, 
  initAdmin 
} = require('../controllers/authController');
const { authMiddleware } = require('../middleware/authMiddleware');

// Public routes
router.post('/login', login);
router.post('/init', initAdmin); // One-time admin initialization

// Protected routes
router.get('/profile', authMiddleware, getProfile);
router.post('/logout', authMiddleware, logout);

module.exports = router;