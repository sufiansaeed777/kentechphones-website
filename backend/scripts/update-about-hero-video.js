// Update About hero video in database
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function updateAboutHeroVideo() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to:', process.env.MONGO_URI);

    // Update About hero video with new Kentech video
    const result = await Setting.findOneAndUpdate(
      {},
      {
        $set: {
          'aboutHero.backgroundMedia': '/uploads/kentech-about-hero.mp4'
        }
      },
      { new: true }
    );

    console.log('\n✅ UPDATED:');
    console.log('About Hero Video:', result.aboutHero.backgroundMedia);
    console.log('\n🎉 About hero video updated successfully!');

    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ ERROR:', error);
    process.exit(1);
  }
}

updateAboutHeroVideo();
