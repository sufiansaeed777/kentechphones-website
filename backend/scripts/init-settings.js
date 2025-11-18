// Script to initialize settings document
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function initSettings() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DanielDB');
    console.log('Connected to MongoDB');
    
    // Check if settings already exist
    let settings = await Setting.findOne();
    
    if (!settings) {
      // Create new settings with defaults
      settings = new Setting({
        siteName: 'Kentech Phones',
        contactEmail: 'support@kentechphonesandrepairs.co.uk',
        contactPhone: '',
        address: '',
        logo: '/kentech-logo.jpeg',
        tagline: 'Your #1 Phone Repair Specialist',
        bankDetails: {
          accountName: 'KENTECH PHONES LTD',
          sortCode: '40-18-00',
          accountNumber: '21621653'
        },
        homeHero: {
          title: 'Kentech Phones',
          subtitle: 'Premium Device Repair & Services',
          ctaText: 'Book a Repair',
          backgroundType: 'video',
          backgroundMedia: '/videos/hero-video.mp4',
          overlayColor: '#ffffff',
          overlayOpacity: 0.1
        },
        aboutHero: {
          title: 'About Kentech Phones',
          subtitle: 'Your trusted tech partners for phones, tablets, watches, consoles and more.',
          backgroundType: 'animation',
          backgroundMedia: '',
          overlayColor: '#ffffff',
          overlayOpacity: 0
        }
      });
      
      await settings.save();
      console.log('Settings initialized successfully!');
    } else {
      console.log('Settings already exist');
    }
    
    console.log('Current settings:', settings);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

initSettings();