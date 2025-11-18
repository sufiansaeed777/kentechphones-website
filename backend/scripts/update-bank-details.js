// Script to update bank details in existing settings
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Setting = require('../models/Setting');

async function updateBankDetails() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DanielDB');
    console.log('Connected to MongoDB');

    const result = await Setting.findOneAndUpdate(
      {},
      {
        $set: {
          'bankDetails.accountName': 'KENTECH PHONES LTD',
          'bankDetails.sortCode': '40-18-00',
          'bankDetails.accountNumber': '21621653'
        }
      },
      { new: true }
    );

    console.log('Bank details updated successfully!');
    console.log('Updated bank details:', result.bankDetails);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

updateBankDetails();
