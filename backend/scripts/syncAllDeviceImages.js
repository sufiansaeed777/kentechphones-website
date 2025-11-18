// Script to sync all device images from data files to MongoDB
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Phone = require('../models/Phone');
const Tablet = require('../models/Tablet');
const Watch = require('../models/Watch');
const Console = require('../models/Console');

const phoneData = require('../data/phoneData');
const tabData = require('../data/tabData');
const watchData = require('../data/watchData');
const consoleData = require('../data/consoleData');

const syncAllImages = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DanielDB', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    let totalUpdated = 0;

    // Sync phones
    console.log('\n=== Syncing Phone Images ===');
    let phoneCount = 0;
    for (const phoneItem of phoneData) {
      const phone = await Phone.findOne({ 
        brand: phoneItem.brand, 
        model: phoneItem.model 
      });
      
      if (phone && phoneItem.image && phone.image !== phoneItem.image) {
        phone.image = phoneItem.image;
        await phone.save();
        console.log(`Updated image for ${phone.brand} ${phone.model}`);
        phoneCount++;
      }
    }
    console.log(`Phones updated: ${phoneCount}`);
    totalUpdated += phoneCount;

    // Sync tablets
    console.log('\n=== Syncing Tablet Images ===');
    let tabletCount = 0;
    for (const tabletItem of tabData) {
      const tablet = await Tablet.findOne({ 
        brand: tabletItem.brand, 
        model: tabletItem.model 
      });
      
      if (tablet && tabletItem.image && tablet.image !== tabletItem.image) {
        tablet.image = tabletItem.image;
        await tablet.save();
        console.log(`Updated image for ${tablet.brand} ${tablet.model}`);
        tabletCount++;
      }
    }
    console.log(`Tablets updated: ${tabletCount}`);
    totalUpdated += tabletCount;

    // Sync watches
    console.log('\n=== Syncing Watch Images ===');
    let watchCount = 0;
    for (const watchItem of watchData) {
      const watch = await Watch.findOne({ 
        brand: watchItem.brand, 
        model: watchItem.model 
      });
      
      if (watch && watchItem.image && watch.image !== watchItem.image) {
        watch.image = watchItem.image;
        await watch.save();
        console.log(`Updated image for ${watch.brand} ${watch.model}`);
        watchCount++;
      }
    }
    console.log(`Watches updated: ${watchCount}`);
    totalUpdated += watchCount;

    // Sync consoles
    console.log('\n=== Syncing Console Images ===');
    let consoleCount = 0;
    for (const consoleItem of consoleData) {
      const gameConsole = await Console.findOne({ 
        brand: consoleItem.brand, 
        model: consoleItem.model 
      });
      
      if (gameConsole && consoleItem.image && gameConsole.image !== consoleItem.image) {
        gameConsole.image = consoleItem.image;
        await gameConsole.save();
        console.log(`Updated image for ${gameConsole.brand} ${gameConsole.model}`);
        consoleCount++;
      }
    }
    console.log(`Consoles updated: ${consoleCount}`);
    totalUpdated += consoleCount;

    console.log(`\n=== Sync Complete! ===`);
    console.log(`Total devices updated: ${totalUpdated}`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

syncAllImages();