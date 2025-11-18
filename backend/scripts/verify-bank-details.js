// Script to verify bank details in database
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function verifyBankDetails() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DanielDB');
    console.log('Connected to MongoDB');

    const settings = await Setting.findOne();

    if (!settings) {
      console.log('❌ No settings found in database');
      return;
    }

    console.log('\n=== BANK DETAILS VERIFICATION ===');
    if (settings.bankDetails) {
      console.log('✓ Bank Details Found:');
      console.log('  Account Name:', settings.bankDetails.accountName || 'NOT SET');
      console.log('  Sort Code:', settings.bankDetails.sortCode || 'NOT SET');
      console.log('  Account Number:', settings.bankDetails.accountNumber || 'NOT SET');
    } else {
      console.log('❌ Bank Details NOT found in database');
    }

    console.log('\n=== LOGO & VIDEO VERIFICATION ===');
    console.log('  Logo:', settings.logo || 'NOT SET');
    console.log('  Hero Video:', settings.homeHero?.backgroundMedia || 'NOT SET');

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('\nDisconnected from MongoDB');
  }
}

verifyBankDetails();
