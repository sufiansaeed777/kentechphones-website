// Fix About hero to show video instead of animation
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function fixAboutHeroType() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to:', process.env.MONGO_URI);

    // Update About hero to use video type and correct video path
    const result = await Setting.findOneAndUpdate(
      {},
      {
        $set: {
          'aboutHero.backgroundType': 'video',
          'aboutHero.backgroundMedia': '/uploads/kentech-about-hero.mp4'
        }
      },
      { new: true }
    );

    console.log('\n✅ UPDATED:');
    console.log('About Hero Type:', result.aboutHero.backgroundType);
    console.log('About Hero Video:', result.aboutHero.backgroundMedia);
    console.log('\n🎉 About hero now displays video!');

    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ ERROR:', error);
    process.exit(1);
  }
}

fixAboutHeroType();
