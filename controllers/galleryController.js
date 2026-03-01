const Gallery = require('../models/Gallery');
const fs = require('fs');
const path = require('path');

// Get all gallery items
const getAllGallery = async (req, res) => {
  try {
    const gallery = await Gallery.find({ isActive: true }).sort({ createdAt: -1 });
    res.json({ success: true, gallery });
  } catch (error) {
    console.error('Get gallery error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Create new gallery item
const createGalleryItem = async (req, res) => {
  try {
    const { title, description, type } = req.body;
    
    if (!title || !type) {
      return res.status(400).json({ success: false, message: 'Title and type are required' });
    }
    
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'File is required' });
    }
    
    // Create URL for the file
    const url = `/uploads/${req.file.filename}`;
    
    const galleryItem = new Gallery({
      title,
      description: description || '',
      type,
      url,
      isLocal: false
    });
    
    await galleryItem.save();
    
    res.status(201).json({ 
      success: true, 
      message: 'Gallery item created successfully',
      galleryItem 
    });
    
  } catch (error) {
    console.error('Create gallery error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Delete gallery item
const deleteGalleryItem = async (req, res) => {
  try {
    const { id } = req.params;
    
    const galleryItem = await Gallery.findById(id);
    
    if (!galleryItem) {
      return res.status(404).json({ success: false, message: 'Gallery item not found' });
    }
    
    // Delete file from uploads folder if exists
    if (galleryItem.url && galleryItem.url.startsWith('/uploads/')) {
      const filePath = path.join(__dirname, '..', galleryItem.url);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    
    await galleryItem.deleteOne();
    
    res.json({ success: true, message: 'Gallery item deleted successfully' });
    
  } catch (error) {
    console.error('Delete gallery error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get gallery categories
const getGalleryCategories = async (req, res) => {
  try {
    const categories = await Gallery.distinct('category');
    res.json({ success: true, categories: categories.filter(Boolean) });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getAllGallery,
  createGalleryItem,
  deleteGalleryItem,
  getGalleryCategories
};