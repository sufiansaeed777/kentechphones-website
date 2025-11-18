// Update database with complete Kentech Phones settings including media files
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function updateCompleteSettings() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to:', process.env.MONGO_URI);

    // Most recent files from uploads folder:
    // Logo: image-1751148829322-8406696.jpg (most recent image)
    // Video: media-1750777530475-506731214.mp4 (most recent video)

    const completeSettings = {
      siteName: 'Kentech Phones',
      tagline: 'Your Trusted Tech Partner',
      logo: '/uploads/image-1751148829322-8406696.jpg',
      contactEmail: 'support@kentechphonesandrepairs.co.uk',
      contactPhone: '+44 1474 247707',
      address: '24-25 New Rd, Gravesend DA11 0AA',
      homeHero: {
        title: 'Kentech Phones',
        subtitle: 'Premium Device Repair & Services',
        ctaText: 'Book a Repair',
        backgroundType: 'video',
        backgroundMedia: '/uploads/media-1750777530475-506731214.mp4',
        overlayColor: '#ffffff',
        overlayOpacity: 0.1
      },
      aboutHero: {
        title: 'About Kentech Phones',
        subtitle: 'Your trusted tech partners in Gravesend',
        backgroundType: 'animation',
        backgroundMedia: '',
        overlayColor: '#ffffff',
        overlayOpacity: 0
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

    const result = await Setting.findOneAndUpdate(
      {},
      { $set: completeSettings },
      { new: true, upsert: true }
    );

    console.log('\n✅ DATABASE UPDATED SUCCESSFULLY!');
    console.log('================================');
    console.log('Site Name:', result.siteName);
    console.log('Tagline:', result.tagline);
    console.log('Logo:', result.logo);
    console.log('Home Hero Title:', result.homeHero.title);
    console.log('Home Hero Video:', result.homeHero.backgroundMedia);
    console.log('About Hero Title:', result.aboutHero.title);
    console.log('Contact Info:', result.contactInfo);
    console.log('Bank Details:', result.bankDetails);
    console.log('\n🎉 All settings updated with Kentech Phones branding!');

    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ ERROR:', error);
    process.exit(1);
  }
}

updateCompleteSettings();
