// Script to populate database with devices and repairs from data files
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

const populateDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DanielDB', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Clear existing data (optional - comment out if you want to keep existing data)
    console.log('Clearing existing data...');
    await Phone.deleteMany({});
    await Tablet.deleteMany({});
    await Watch.deleteMany({});
    await Console.deleteMany({});

    // Populate phones
    console.log('Populating phones...');
    for (const phone of phoneData) {
      await Phone.create({
        brand: phone.brand,
        model: phone.model,
        image: phone.image || null,
        repairs: phone.repairs || []
      });
    }
    console.log(`Added ${phoneData.length} phones`);

    // Populate tablets
    console.log('Populating tablets...');
    for (const tablet of tabData) {
      await Tablet.create({
        brand: tablet.brand,
        model: tablet.model,
        image: tablet.image || null,
        repairs: tablet.repairs || []
      });
    }
    console.log(`Added ${tabData.length} tablets`);

    // Populate watches
    console.log('Populating watches...');
    for (const watch of watchData) {
      await Watch.create({
        brand: watch.brand,
        model: watch.model,
        image: watch.image || null,
        repairs: watch.repairs || []
      });
    }
    console.log(`Added ${watchData.length} watches`);

    // Populate consoles
    console.log('Populating consoles...');
    for (const gameConsole of consoleData) {
      await Console.create({
        brand: gameConsole.brand,
        model: gameConsole.model,
        image: gameConsole.image || null,
        repairs: gameConsole.repairs || []
      });
    }
    console.log(`Added ${consoleData.length} consoles`);

    // Show summary
    const totalDevices = phoneData.length + tabData.length + watchData.length + consoleData.length;
    let totalRepairs = 0;
    
    phoneData.forEach(phone => totalRepairs += (phone.repairs?.length || 0));
    tabData.forEach(tablet => totalRepairs += (tablet.repairs?.length || 0));
    watchData.forEach(watch => totalRepairs += (watch.repairs?.length || 0));
    consoleData.forEach(console => totalRepairs += (console.repairs?.length || 0));

    console.log('\n=== Database Population Complete ===');
    console.log(`Total devices added: ${totalDevices}`);
    console.log(`Total repairs added: ${totalRepairs}`);
    console.log(`Device categories: 4 (phone, tablet, watch, console)`);

    process.exit(0);
  } catch (error) {
    console.error('Error populating database:', error);
    process.exit(1);
  }
};

// Run the script
populateDatabase();