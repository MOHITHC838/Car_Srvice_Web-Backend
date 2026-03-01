const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Connection string
const MONGODB_URI = 'mongodb+srv://santhoshradha360_db_user:LmSpTHfeEVpDmVdW@car-service-app.c90a2hu.mongodb.net/car_service_db';

async function initAdmin() {
  try {
    console.log('🔗 Connecting to MongoDB Atlas...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas');
    
    // Create User model
    const userSchema = new mongoose.Schema({
      email: { type: String, required: true, unique: true },
      password: { type: String, required: true },
      name: { type: String, required: true },
      role: { type: String, default: 'admin' },
      permissions: [String],
      isActive: { type: Boolean, default: true },
      createdAt: { type: Date, default: Date.now }
    });
    
    const User = mongoose.models.User || mongoose.model('User', userSchema);
    
    // Check if admin exists
    const adminExists = await User.findOne({ email: 'admin@gmail.com' });
    
    if (adminExists) {
      console.log('⚠️ Admin user already exists');
    } else {
      // Hash password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('Admin@1234', salt);
      
      // Create admin user
      const adminUser = new User({
        email: 'admin@gmail.com',
        password: hashedPassword,
        name: 'Administrator',
        role: 'admin',
        permissions: ['manage_products', 'manage_services', 'manage_content', 'view_analytics']
      });
      
      await adminUser.save();
      console.log('✅ Admin user created successfully');
      console.log('📧 Email: admin@gmail.com');
      console.log('🔑 Password: Admin@1234');
    }
    
    // Create sample products
    const productSchema = new mongoose.Schema({
      name: String,
      description: String,
      price: Number,
      image: String,
      category: String,
      features: [String],
      rating: Number,
      stock: Number,
      createdAt: { type: Date, default: Date.now }
    });
    
    const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
    
    const sampleProducts = [
      {
        name: 'Carbon Fiber Spoiler',
        description: 'High-quality carbon fiber spoiler for enhanced aerodynamics',
        price: 299.99,
        image: 'https://images.unsplash.com/photo-1555212697-194d092e3b8f?w=400',
        category: 'Exterior Styling',
        features: ['Carbon Fiber Material', 'Easy Installation', 'Aerodynamic Design'],
        rating: 4.7,
        stock: 15
      },
      {
        name: 'LED Headlight Kit',
        description: 'Ultra-bright LED headlight conversion kit',
        price: 189.99,
        image: 'https://images.unsplash.com/photo-1593941707882-a5bba5338fe3?w-400',
        category: 'Lighting Systems',
        features: ['6000K White Light', 'Plug & Play', 'Energy Efficient'],
        rating: 4.5,
        stock: 25
      }
    ];
    
    await Product.deleteMany({});
    await Product.insertMany(sampleProducts);
    console.log('✅ Sample products added');
    
    // Create sample services
    const serviceSchema = new mongoose.Schema({
      title: String,
      description: String,
      duration: String,
      image: String,
      features: [String],
      rating: Number,
      createdAt: { type: Date, default: Date.now }
    });
    
    const Service = mongoose.models.Service || mongoose.model('Service', serviceSchema);
    
    const sampleServices = [
      {
        title: 'Custom Wrap Installation',
        description: 'Professional vinyl wrap installation service',
        duration: '2-3 days',
        image: 'https://images.unsplash.com/photo-1563720223488-8f2f62a6e71a?w=400',
        features: ['Premium Materials', 'Expert Installation', '5-Year Warranty'],
        rating: 4.8
      },
      {
        title: 'Interior Detailing',
        description: 'Complete interior cleaning and detailing',
        duration: '4-6 hours',
        image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=400',
        features: ['Deep Cleaning', 'Leather Treatment', 'Odor Removal'],
        rating: 4.9
      }
    ];
    
    await Service.deleteMany({});
    await Service.insertMany(sampleServices);
    console.log('✅ Sample services added');
    
    console.log('\n🎉 Database initialization complete!');
    console.log('📊 Check MongoDB Atlas to see your data');
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
    process.exit(0);
  }
}

initAdmin();