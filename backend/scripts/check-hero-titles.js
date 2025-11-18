// Script to check hero titles in database
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function checkHeroTitles() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DanielDB');
    console.log('Connected to MongoDB\n');

    const settings = await Setting.findOne();

    if (!settings) {
      console.log('❌ No settings found in database');
      return;
    }

    console.log('═══════════════════════════════════════════════════');
    console.log('CURRENT HERO TITLES IN DATABASE');
    console.log('═══════════════════════════════════════════════════\n');

    console.log('HOME HERO:');
    console.log(`  Title: "${settings.homeHero?.title || 'NOT SET'}"`);
    console.log(`  Subtitle: "${settings.homeHero?.subtitle || 'NOT SET'}"`);
    console.log('');

    console.log('ABOUT HERO:');
    console.log(`  Title: "${settings.aboutHero?.title || 'NOT SET'}"`);
    console.log(`  Subtitle: "${settings.aboutHero?.subtitle || 'NOT SET'}"`);
    console.log('');

    console.log('SITE NAME:');
    console.log(`  "${settings.siteName || 'NOT SET'}"`);
    console.log('');

    // Check for old branding
    const hasOldBranding =
      (settings.homeHero?.title && settings.homeHero.title.includes('Gadgets Xperts')) ||
      (settings.homeHero?.subtitle && settings.homeHero.subtitle.includes('Gadgets Xperts')) ||
      (settings.aboutHero?.title && settings.aboutHero.title.includes('Gadgets Xperts')) ||
      (settings.aboutHero?.subtitle && settings.aboutHero.subtitle.includes('Gadgets Xperts')) ||
      (settings.siteName && settings.siteName.includes('Gadgets Xperts'));

    console.log('═══════════════════════════════════════════════════');
    if (hasOldBranding) {
      console.log('❌ OLD BRANDING FOUND IN DATABASE!');
    } else {
      console.log('✅ No old branding found');
    }
    console.log('═══════════════════════════════════════════════════');

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
}

checkHeroTitles();
