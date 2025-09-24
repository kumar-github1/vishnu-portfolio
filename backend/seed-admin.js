const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const connectDB = require('./config/database');

// Load environment variables
dotenv.config();

const createAdminUser = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Check if admin user already exists
    const existingAdmin = await User.findOne({ email: 'admin@portfolio.com' });

    if (existingAdmin) {
      console.log('Admin user already exists!');
      console.log(`Email: admin@portfolio.com`);
      console.log(`Role: ${existingAdmin.role}`);
      process.exit(0);
    }

    // Create admin user
    const adminUser = new User({
      username: 'admin',
      email: 'admin@portfolio.com',
      password: 'admin123456', // This will be hashed automatically
      firstName: 'Portfolio',
      lastName: 'Admin',
      role: 'admin'
    });

    await adminUser.save();

    console.log('✅ Admin user created successfully!');
    console.log('📧 Email: admin@portfolio.com');
    console.log('🔑 Password: admin123456');
    console.log('👤 Role: admin');
    console.log('');
    console.log('⚠️  IMPORTANT: Change the admin password after first login!');

    process.exit(0);

  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    process.exit(1);
  }
};

// Run the script
createAdminUser();