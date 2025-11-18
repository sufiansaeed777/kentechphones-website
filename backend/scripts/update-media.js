// Script to update logo and video in existing settings
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function updateMedia() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DanielDB');
    console.log('Connected to MongoDB');
    
    const result = await Setting.findOneAndUpdate(
      {},
      {
        $set: {
          logo: '/kentech-logo.jpeg',
          'homeHero.backgroundMedia': '/videos/hero-video.mp4'
        }
      },
      { new: true }
    );
    
    console.log('Settings updated successfully!');
    console.log('Updated settings:', result);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

updateMedia();
