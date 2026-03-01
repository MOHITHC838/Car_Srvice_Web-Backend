const Feedback = require('../models/Feedback');

// Submit feedback
exports.submitFeedback = async (req, res) => {
  try {
    const { name, email, rating, message, service } = req.body;

    // Validate required fields
    if (!name || !rating || !message) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, rating and message are required' 
      });
    }

    // Create feedback
    const feedback = new Feedback({
      name,
      email,
      rating: parseInt(rating),
      message,
      service
    });

    await feedback.save();

    res.status(201).json({
      success: true,
      message: 'Thank you for your feedback!',
      feedback
    });
  } catch (error) {
    console.error('Submit feedback error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Get all feedbacks
exports.getAllFeedbacks = async (req, res) => {
  try {
    const { page = 1, limit = 20, approved = true } = req.query;
    
    let filter = { isApproved: approved === 'true' };
    
    const feedbacks = await Feedback.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Feedback.countDocuments(filter);

    res.status(200).json({
      success: true,
      count: feedbacks.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: parseInt(page),
      feedbacks
    });
  } catch (error) {
    console.error('Get feedbacks error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Toggle feedback approval (Admin only)
exports.toggleApproval = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);
    
    if (!feedback) {
      return res.status(404).json({ 
        success: false, 
        message: 'Feedback not found' 
      });
    }

    feedback.isApproved = !feedback.isApproved;
    await feedback.save();

    res.status(200).json({
      success: true,
      message: `Feedback ${feedback.isApproved ? 'approved' : 'unapproved'} successfully`,
      feedback
    });
  } catch (error) {
    console.error('Toggle approval error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};

// Delete feedback (Admin only)
exports.deleteFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);
    
    if (!feedback) {
      return res.status(404).json({ 
        success: false, 
        message: 'Feedback not found' 
      });
    }

    await feedback.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Feedback deleted successfully'
    });
  } catch (error) {
    console.error('Delete feedback error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
};