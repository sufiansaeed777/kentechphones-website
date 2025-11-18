// backend/controllers/adminController.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Phone = require('../models/Phone');
const Tablet = require('../models/Tablet');
const Watch = require('../models/Watch');
const Console = require('../models/Console');
const Repair = require('../models/Repair');

// Login admin with attempt limiting
exports.login = async (req, res) => {
  const { username, password } = req.body;
  
  try {
    // Find user and select additional fields for lockout
    const user = await User.findOne({ username }).select('+loginAttempts +lockUntil');
    
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    // Check if account is locked
    if (user.isLocked) {
      const lockTime = Math.ceil((user.lockUntil - Date.now()) / 1000 / 60); // minutes
      return res.status(423).json({ 
        message: `Account is locked due to too many failed login attempts. Please try again in ${lockTime} minutes.`,
        lockUntil: user.lockUntil,
        isLocked: true
      });
    }
    
    // Check password
    const isMatch = await user.comparePassword(password);
    
    if (!isMatch) {
      // Increment login attempts
      await user.incLoginAttempts();
      
      // Calculate remaining attempts
      const remainingAttempts = Math.max(0, 5 - (user.loginAttempts + 1));
      
      if (remainingAttempts === 0) {
        return res.status(423).json({ 
          message: 'Account has been locked due to too many failed login attempts. Please try again in 30 minutes.',
          isLocked: true
        });
      }
      
      return res.status(401).json({ 
        message: `Invalid credentials. ${remainingAttempts} attempt${remainingAttempts !== 1 ? 's' : ''} remaining.`,
        remainingAttempts
      });
    }
    
    // Reset login attempts on successful login
    if (user.loginAttempts > 0) {
      await user.resetLoginAttempts();
    }
    
    // Create JWT token with token version
    const token = jwt.sign(
      { 
        id: user._id, 
        username: user.username,
        tokenVersion: user.tokenVersion || 0
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.json({ token });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    // Get all devices with their repairs
    const [phones, tablets, watches, consoles] = await Promise.all([
      Phone.find({}),
      Tablet.find({}),
      Watch.find({}),
      Console.find({})
    ]);
    
    // Count devices
    const phoneCount = phones.length;
    const tabletCount = tablets.length;
    const watchCount = watches.length;
    const consoleCount = consoles.length;
    const deviceCount = phoneCount + tabletCount + watchCount + consoleCount;
    
    // Count total repairs from embedded repairs
    let repairCount = 0;
    phones.forEach(phone => {
      if (phone.repairs && Array.isArray(phone.repairs)) {
        repairCount += phone.repairs.length;
      }
    });
    tablets.forEach(tablet => {
      if (tablet.repairs && Array.isArray(tablet.repairs)) {
        repairCount += tablet.repairs.length;
      }
    });
    watches.forEach(watch => {
      if (watch.repairs && Array.isArray(watch.repairs)) {
        repairCount += watch.repairs.length;
      }
    });
    consoles.forEach(console => {
      if (console.repairs && Array.isArray(console.repairs)) {
        repairCount += console.repairs.length;
      }
    });
    
    console.log('Dashboard Stats Debug:', {
      phoneCount,
      tabletCount,
      watchCount,
      consoleCount,
      totalRepairs: repairCount,
      categories: categoryCount
    });
    
    // Count actual device types that have at least one device
    const deviceTypes = new Set();
    if (phoneCount > 0) deviceTypes.add('phone');
    if (tabletCount > 0) deviceTypes.add('tablet');
    if (watchCount > 0) deviceTypes.add('watch');
    if (consoleCount > 0) deviceTypes.add('console');
    const categoryCount = deviceTypes.size;
    
    res.json({
      deviceCount,
      repairCount,
      categoryCount
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Change password
exports.changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  
  try {
    // Get user with password field
    const user = await User.findById(req.user.id).select('+password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Verify current password
    const isMatch = await user.comparePassword(currentPassword);
    
    if (!isMatch) {
      return res.status(401).json({ message: 'Current password is incorrect' });
    }
    
    // Update password (this will trigger the pre-save hook to hash and increment tokenVersion)
    user.password = newPassword;
    await user.save();
    
    res.json({ 
      message: 'Password changed successfully. Please login again.',
      requiresLogin: true 
    });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
