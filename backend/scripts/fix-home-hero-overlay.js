// Fix Home hero overlay to make text visible
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function fixHomeHeroOverlay() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to:', process.env.MONGO_URI);

    // Change overlay to dark color so white text is visible
    const result = await Setting.findOneAndUpdate(
      {},
      {
        $set: {
          'homeHero.overlayColor': '#000000',
          'homeHero.overlayOpacity': 0.3
        }
      },
      { new: true }
    );

    console.log('\n✅ UPDATED Home Hero Overlay:');
    console.log('Overlay Color:', result.homeHero.overlayColor);
    console.log('Overlay Opacity:', result.homeHero.overlayOpacity);
    console.log('\n🎉 White text should now be visible on video!');

    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ ERROR:', error);
    process.exit(1);
  }
}

fixHomeHeroOverlay();
