// Force update About hero to video in database
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function forceUpdateAboutHero() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to:', process.env.MONGO_URI);

    // Get current settings
    const currentSettings = await Setting.findOne({});
    console.log('\n📋 CURRENT About Hero Settings:');
    console.log('Type:', currentSettings.aboutHero.backgroundType);
    console.log('Media:', currentSettings.aboutHero.backgroundMedia);

    // Force update to video
    const result = await Setting.updateOne(
      {},
      {
        $set: {
          'aboutHero.backgroundType': 'video',
          'aboutHero.backgroundMedia': '/uploads/kentech-about-hero.mp4'
        }
      }
    );

    console.log('\n✅ UPDATE RESULT:', result);

    // Verify update
    const updated = await Setting.findOne({});
    console.log('\n✅ UPDATED About Hero Settings:');
    console.log('Type:', updated.aboutHero.backgroundType);
    console.log('Media:', updated.aboutHero.backgroundMedia);
    console.log('\n🎉 About hero forcefully updated to video!');

    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ ERROR:', error);
    process.exit(1);
  }
}

forceUpdateAboutHero();
