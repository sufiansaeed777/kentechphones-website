// backend/data/updateAdminPassword.js
const mongoose = require('mongoose');
const User = require('../models/User');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

// Connect to DB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Update admin password
const updateAdminPassword = async () => {
  try {
    // Find admin user
    const admin = await User.findOne({ username: 'admin' });
    
    if (!admin) {
      // Create new admin if doesn't exist
      await User.create({
        username: 'admin',
        password: 'Muneeb@2728',
        isAdmin: true
      });
      console.log('Admin user created with new password');
    } else {
      // Update existing admin password
      admin.password = 'Muneeb@2728';
      await admin.save();
      console.log('Admin password updated successfully');
    }
    
    process.exit();
  } catch (error) {
    console.error('Error updating admin password:', error);
    process.exit(1);
  }
};

updateAdminPassword();