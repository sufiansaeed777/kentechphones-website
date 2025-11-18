// Fix logo and video in database
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function fixLogoAndVideo() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to:', process.env.MONGO_URI);

    // Update logo and video with new Kentech files
    const result = await Setting.findOneAndUpdate(
      {},
      {
        $set: {
          logo: '/uploads/kentech-logo.jpeg',
          'homeHero.backgroundMedia': '/uploads/kentech-hero-video.mp4'
        }
      },
      { new: true }
    );

    console.log('\n✅ UPDATED:');
    console.log('Logo:', result.logo);
    console.log('Home Hero Video:', result.homeHero.backgroundMedia);
    console.log('\n🎉 Logo and video updated successfully!');

    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ ERROR:', error);
    process.exit(1);
  }
}

fixLogoAndVideo();
