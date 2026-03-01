const express = require('express');
const router = express.Router();
const {
  getAllGallery,
  createGalleryItem,
  deleteGalleryItem,
  getGalleryCategories
} = require('../controllers/galleryController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Public routes
router.get('/', getAllGallery);
router.get('/categories', getGalleryCategories);

// Admin routes (protected)
router.post('/', authMiddleware, adminMiddleware, upload.single('file'), createGalleryItem);
router.delete('/:id', authMiddleware, adminMiddleware, deleteGalleryItem);

module.exports = router;