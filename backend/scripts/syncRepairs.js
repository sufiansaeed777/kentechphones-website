// Script to sync repairs from data files to MongoDB
const mongoose = require('mongoose');
const Phone = require('../models/Phone');
const Tablet = require('../models/Tablet');
const Watch = require('../models/Watch');
const Console = require('../models/Console');

const phoneData = require('../data/phoneData');
const tabData = require('../data/tabData');
const watchData = require('../data/watchData');
const consoleData = require('../data/consoleData');

const syncRepairs = async () => {
  try {
    console.log('Starting repair sync...');
    
    // Sync phone repairs
    for (const phoneItem of phoneData) {
      const phone = await Phone.findOne({ 
        brand: phoneItem.brand, 
        model: phoneItem.model 
      });
      
      if (phone && phoneItem.repairs && phoneItem.repairs.length > 0) {
        phone.repairs = phoneItem.repairs;
        await phone.save();
        console.log(`Updated repairs for ${phone.brand} ${phone.model}`);
      }
    }
    
    // Sync tablet repairs
    for (const tabletItem of tabData) {
      const tablet = await Tablet.findOne({ 
        brand: tabletItem.brand, 
        model: tabletItem.model 
      });
      
      if (tablet && tabletItem.repairs && tabletItem.repairs.length > 0) {
        tablet.repairs = tabletItem.repairs;
        await tablet.save();
        console.log(`Updated repairs for ${tablet.brand} ${tablet.model}`);
      }
    }
    
    // Sync watch repairs
    for (const watchItem of watchData) {
      const watch = await Watch.findOne({ 
        brand: watchItem.brand, 
        model: watchItem.model 
      });
      
      if (watch && watchItem.repairs && watchItem.repairs.length > 0) {
        watch.repairs = watchItem.repairs;
        await watch.save();
        console.log(`Updated repairs for ${watch.brand} ${watch.model}`);
      }
    }
    
    // Sync console repairs
    for (const consoleItem of consoleData) {
      const gameConsole = await Console.findOne({ 
        brand: consoleItem.brand, 
        model: consoleItem.model 
      });
      
      if (gameConsole && consoleItem.repairs && consoleItem.repairs.length > 0) {
        gameConsole.repairs = consoleItem.repairs;
        await gameConsole.save();
        console.log(`Updated repairs for ${gameConsole.brand} ${gameConsole.model}`);
      }
    }
    
    console.log('Repair sync completed!');
  } catch (error) {
    console.error('Error syncing repairs:', error);
  }
};

module.exports = syncRepairs;