const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Login controller - SIMPLIFIED VERSION
const login = async (req, res) => {
  try {
    const { email, password, bypassPassword } = req.body;

    console.log('🔐 Login attempt:', { email, bypassPassword });

    // For development: Accept any password for admin@gmail.com
    if (email === 'admin@gmail.com') {
      
      // Find or create admin user
      let user = await User.findOne({ email: 'admin@gmail.com' });
      
      if (!user) {
        console.log('⚠️ No admin found, creating one...');
        
        // Create admin user
        user = new User({
          name: 'Administrator',
          email: 'admin@gmail.com',
          password: 'Admin@1234', // Default password
          role: 'admin',
          isActive: true
        });

        await user.save();
        console.log('✅ Admin user created');
      }

      // DEVELOPMENT ONLY: Skip password check if bypass flag is true
      if (bypassPassword !== true && password !== user.password) {
        console.log('❌ Password mismatch');
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password'
        });
      }

      // Generate JWT token
      const token = jwt.sign(
        { userId: user._id.toString(), email: user.email, role: user.role },
        process.env.JWT_SECRET || 'dev-secret-key-123',
        { expiresIn: '7d' }
      );

      // Prepare user data
      const userData = {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      };

      console.log('✅ Login successful for:', user.email);

      res.json({
        success: true,
        message: 'Login successful',
        token,
        user: userData
      });

    } else {
      res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

  } catch (error) {
    console.error('❌ Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error: ' + error.message
    });
  }
};

// Get user profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      user
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Logout
const logout = async (req, res) => {
  try {
    res.json({
      success: true,
      message: 'Logged out successfully'
    });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// Initialize admin (one-time setup) - SIMPLIFIED
const initAdmin = async (req, res) => {
  try {
    // Delete any existing admin
    await User.deleteMany({ email: 'admin@gmail.com' });
    
    // Create admin user
    const admin = new User({
      name: 'Administrator',
      email: 'admin@gmail.com',
      password: 'Admin@1234',
      role: 'admin',
      isActive: true
    });

    await admin.save();

    console.log('✅ Admin initialized successfully');

    res.json({
      success: true,
      message: 'Admin created successfully'
    });

  } catch (error) {
    console.error('Init admin error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error: ' + error.message
    });
  }
};

// Development-only endpoint to force login
const devLogin = async (req, res) => {
  try {
    const token = jwt.sign(
      { 
        userId: 'dev-admin-id',
        email: 'admin@gmail.com',
        role: 'admin' 
      },
      process.env.JWT_SECRET || 'dev-secret-key-123',
      { expiresIn: '7d' }
    );
    
    res.json({
      success: true,
      message: 'Development login successful',
      token,
      user: {
        id: 'dev-admin-id',
        name: 'Administrator',
        email: 'admin@gmail.com',
        role: 'admin'
      }
    });
  } catch (error) {
    console.error('Dev login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

module.exports = {
  login,
  getProfile,
  logout,
  initAdmin,
  devLogin
};