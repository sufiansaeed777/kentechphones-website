// Script to test what the API is serving
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function testAPISettings() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DanielDB');
    console.log('🔍 TESTING WHAT API WILL SERVE TO FRONTEND\n');
    console.log('═══════════════════════════════════════════════════');

    const settings = await Setting.findOne();

    if (!settings) {
      console.log('❌ ERROR: No settings in database!');
      return;
    }

    // Simulate what the API endpoint returns
    const apiResponse = {
      siteName: settings.siteName,
      logo: settings.logo,
      tagline: settings.tagline,
      bankDetails: settings.bankDetails,
      homeHero: {
        title: settings.homeHero.title,
        subtitle: settings.homeHero.subtitle,
        ctaText: settings.homeHero.ctaText,
        backgroundType: settings.homeHero.backgroundType,
        backgroundMedia: settings.homeHero.backgroundMedia,
        overlayColor: settings.homeHero.overlayColor,
        overlayOpacity: settings.homeHero.overlayOpacity
      },
      aboutHero: {
        title: settings.aboutHero.title,
        subtitle: settings.aboutHero.subtitle,
        backgroundType: settings.aboutHero.backgroundType,
        backgroundMedia: settings.aboutHero.backgroundMedia,
        overlayColor: settings.aboutHero.overlayColor,
        overlayOpacity: settings.aboutHero.overlayOpacity
      }
    };

    console.log('API RESPONSE (what frontend receives):');
    console.log('───────────────────────────────────────────────────');
    console.log(JSON.stringify(apiResponse, null, 2));
    console.log('───────────────────────────────────────────────────\n');

    // Check for issues
    const issues = [];
    if (apiResponse.siteName !== 'Kentech Phones') {
      issues.push(`Site Name: "${apiResponse.siteName}" (should be "Kentech Phones")`);
    }
    if (apiResponse.homeHero.title !== 'Kentech Phones') {
      issues.push(`Home Hero Title: "${apiResponse.homeHero.title}" (should be "Kentech Phones")`);
    }
    if (apiResponse.aboutHero.title !== 'About Kentech Phones') {
      issues.push(`About Hero Title: "${apiResponse.aboutHero.title}" (should be "About Kentech Phones")`);
    }

    // Check for old branding
    const jsonStr = JSON.stringify(apiResponse);
    if (jsonStr.includes('Gadgets Xperts') || jsonStr.includes('Daniel')) {
      issues.push('OLD BRANDING DETECTED in API response!');
    }

    console.log('═══════════════════════════════════════════════════');
    if (issues.length === 0) {
      console.log('✅ API IS SERVING CORRECT DATA!');
      console.log('✅ Frontend will receive "Kentech Phones"');
      console.log('\n💡 If you see old data in browser:');
      console.log('   1. Clear browser cache (Ctrl+Shift+Delete)');
      console.log('   2. Hard refresh (Ctrl+F5)');
      console.log('   3. Restart development server');
    } else {
      console.log('❌ ISSUES FOUND:');
      issues.forEach(issue => console.log(`   - ${issue}`));
    }
    console.log('═══════════════════════════════════════════════════');

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
  }
}

testAPISettings();
