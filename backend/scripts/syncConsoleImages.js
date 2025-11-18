// Script to sync console images from consoleData.js to MongoDB
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Console = require('../models/Console');
const consoleData = require('../data/consoleData');

const syncConsoleImages = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DanielDB', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    let updatedCount = 0;
    
    for (const consoleItem of consoleData) {
      const gameConsole = await Console.findOne({ 
        brand: consoleItem.brand, 
        model: consoleItem.model 
      });
      
      if (gameConsole && consoleItem.image) {
        gameConsole.image = consoleItem.image;
        await gameConsole.save();
        console.log(`Updated image for ${gameConsole.brand} ${gameConsole.model}`);
        updatedCount++;
      } else if (!gameConsole) {
        // Create new console if it doesn't exist
        await Console.create(consoleItem);
        console.log(`Created new console: ${consoleItem.brand} ${consoleItem.model}`);
        updatedCount++;
      }
    }
    
    console.log(`\nSync complete! Updated/created ${updatedCount} consoles.`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

syncConsoleImages();