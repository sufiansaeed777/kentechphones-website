// Show current database settings
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function showCurrentSettings() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to:', process.env.MONGO_URI);

    const settings = await Setting.findOne();

    if (!settings) {
      console.log('❌ No settings found in database!');
    } else {
      console.log('\n📋 CURRENT DATABASE SETTINGS:');
      console.log('================================');
      console.log(JSON.stringify(settings, null, 2));
    }

    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ ERROR:', error);
    process.exit(1);
  }
}

showCurrentSettings();
