// Fix DanielDB database with correct Kentech Phones settings
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function fixDanielDBSettings() {
  try {
    // Connect to the actual DanielDB database from .env
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to:', process.env.MONGO_URI);

    // Check current settings
    let settings = await Setting.findOne();
    console.log('\n📋 CURRENT SETTINGS IN DATABASE:');
    if (settings) {
      console.log('Site Name:', settings.siteName);
      console.log('Home Hero Title:', settings.homeHero?.title);
      console.log('About Hero Title:', settings.aboutHero?.title);
      console.log('Tagline:', settings.tagline);
      console.log('Bank Details:', settings.bankDetails);
    } else {
      console.log('⚠️  No settings found - will create new ones');
    }

    // Update with correct Kentech Phones settings
    const correctSettings = {
      siteName: 'Kentech Phones',
      tagline: 'Your Trusted Tech Partner',
      logo: '/uploads/logo.png',
      homeHero: {
        title: 'Kentech Phones',
        subtitle: 'Premium Device Repair & Services',
        video: '/uploads/hero-video.mp4'
      },
      aboutHero: {
        title: 'About Kentech Phones',
        subtitle: 'Your trusted tech partners in Gravesend'
      },
      contactInfo: {
        phone: '+44 1474 247707',
        email: 'support@kentechphonesandrepairs.co.uk',
        address: '24-25 New Rd, Gravesend DA11 0AA'
      },
      bankDetails: {
        accountName: 'KENTECH PHONES LTD',
        sortCode: '40-18-00',
        accountNumber: '21621653'
      }
    };

    if (settings) {
      // Update existing
      Object.assign(settings, correctSettings);
      await settings.save();
      console.log('\n✅ UPDATED existing settings');
    } else {
      // Create new
      settings = new Setting(correctSettings);
      await settings.save();
      console.log('\n✅ CREATED new settings');
    }

    // Verify the update
    const verified = await Setting.findOne();
    console.log('\n✅ VERIFIED - NEW SETTINGS IN DATABASE:');
    console.log('Site Name:', verified.siteName);
    console.log('Home Hero Title:', verified.homeHero?.title);
    console.log('About Hero Title:', verified.aboutHero?.title);
    console.log('Tagline:', verified.tagline);
    console.log('Bank Details:', verified.bankDetails);

    console.log('\n🎉 SUCCESS! DanielDB updated with Kentech Phones settings!');

    await mongoose.connection.close();
    console.log('✅ Database connection closed');

  } catch (error) {
    console.error('❌ ERROR:', error);
    process.exit(1);
  }
}

fixDanielDBSettings();
