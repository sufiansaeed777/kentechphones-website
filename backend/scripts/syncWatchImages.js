// Script to sync watch images from watchData.js to MongoDB
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Watch = require('../models/Watch');
const watchData = require('../data/watchData');

const syncWatchImages = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DanielDB', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    let updatedCount = 0;
    
    for (const watchItem of watchData) {
      const watch = await Watch.findOne({ 
        brand: watchItem.brand, 
        model: watchItem.model 
      });
      
      if (watch && watchItem.image) {
        watch.image = watchItem.image;
        await watch.save();
        console.log(`Updated image for ${watch.brand} ${watch.model}`);
        updatedCount++;
      } else if (!watch) {
        // Create new watch if it doesn't exist
        await Watch.create(watchItem);
        console.log(`Created new watch: ${watchItem.brand} ${watchItem.model}`);
        updatedCount++;
      }
    }
    
    console.log(`\nSync complete! Updated/created ${updatedCount} watches.`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

syncWatchImages();