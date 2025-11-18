// Script to add images to watches in MongoDB based on model names
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

const Watch = require('../models/Watch');

// Image mapping for watches
const watchImageMap = {
  // Apple Watch Series 10
  'IWATCH SERIES 10 (46MM)': '/images/watches/iwatchseries10_46mm.jpg',
  'IWATCH SERIES 10 (42MM)': '/images/watches/iwatchseries10_42mm.jpg',
  
  // Apple Watch Ultra
  'IWATCH SERIES ULTRA 2 2023 (49MM)': '/images/watches/iwatchseriesultra202349mm.jpg',
  'IWATCH SERIES ULTRA 2022 (49MM)': '/images/watches/iwatchseriesultra202249mm.jpg',
  
  // Apple Watch Series 9
  'IWATCH SERIES 9 (45MM)': '/images/watches/iwatchseries945mm.jpg',
  'IWATCH SERIES 9 (41MM)': '/images/watches/iwatchseries941mm.jpg',
  
  // Apple Watch Series 8
  'IWATCH SERIES 8 (45MM)': '/images/watches/iwatchseries845mm.jpg',
  'IWATCH SERIES 8 (41MM)': '/images/watches/iwatchseries841mm.jpg',
  
  // Apple Watch SE
  'IWATCH SERIES SE (44MM) 2ND GEN 2022': '/images/watches/iwatchseriesse44mm2ndgen.jpeg',
  'IWATCH SERIES SE (40MM) 2ND GEN 2022': '/images/watches/iwatchseriesse40mm2ndgen.jpeg',
  'IWATCH SERIES SE (44MM) (1st Gen - 2020)': '/images/watches/iwatchseriesse44mm.jpeg',
  'IWATCH SERIES SE (40MM) (1st Gen - 2020)': '/images/watches/iwatchseriesse40mm.jpeg',
  
  // Apple Watch Series 7
  'IWATCH SERIES 7 (45MM)': '/images/watches/iwatchseries745mm.jpg',
  'IWATCH SERIES 7 (41MM)': '/images/watches/iwatchseries741mm.jpg',
  
  // Apple Watch Series 6
  'IWATCH SERIES 6 (44MM)': '/images/watches/iwatchseries644mm.jpg',
  'IWATCH SERIES 6 (40MM)': '/images/watches/iwatchseries640mm.jpg',
  
  // Apple Watch Series 5
  'IWATCH SERIES 5 (44MM)': '/images/watches/iwatchseries544mm.jpg',
  'IWATCH SERIES 5 (40MM)': '/images/watches/iwatchseries540mm.jpg',
  
  // Apple Watch Series 4
  'IWATCH SERIES 4 (44MM)': '/images/watches/iwatchseries444mm.jpg',
  'IWATCH SERIES 4 (40MM)': '/images/watches/iwatchseries440mm.jpg',
  
  // Apple Watch Series 3
  'IWATCH SERIES 3 (42MM)': '/images/watches/iwatchseries342mm.jpg',
  'IWATCH SERIES 3 (38MM)': '/images/watches/iwatchseries338mm.jpg',
  'IWATCH SERIES 3 (42MM) GPS + CELLULAR': '/images/watches/iwatchseries342mmcellular.jpg',
  'IWATCH SERIES 3 38MM GPS + Cellular': '/images/watches/iwatchseries338mmcellular.jpg',
  
  // Apple Watch Series 2
  'IWATCH SERIES 2 (42MM)': '/images/watches/iwatchseries242mm.jpg',
  'IWATCH SERIES 2 (38MM)': '/images/watches/iwatchseries238mm.jpg',
  
  // Apple Watch Series 1
  'IWATCH SERIES 1 (42MM)': '/images/watches/iwatchseries142mm.jpg',
  'IWATCH SERIES 1 (38MM)': '/images/watches/iwatchseries138mm.jpg'
};

const fixWatchImages = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DanielDB', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    const watches = await Watch.find({});
    console.log(`Found ${watches.length} watches`);
    
    let updatedCount = 0;
    
    for (const watch of watches) {
      const imageUrl = watchImageMap[watch.model];
      
      if (imageUrl && watch.image !== imageUrl) {
        watch.image = imageUrl;
        await watch.save();
        console.log(`Updated image for ${watch.model}`);
        updatedCount++;
      } else if (!imageUrl && !watch.image) {
        // Use a default image based on series number
        const model = watch.model.toUpperCase();
        let defaultImage = '/images/watches/iwatchdefault.jpg';
        
        if (model.includes('SERIES 9')) defaultImage = '/images/watches/iwatchseries941mm.jpg';
        else if (model.includes('SERIES 8')) defaultImage = '/images/watches/iwatchseries841mm.jpg';
        else if (model.includes('SERIES 7')) defaultImage = '/images/watches/iwatchseries7.jpg';
        else if (model.includes('SERIES 6')) defaultImage = '/images/watches/iwatch series6.jpg';
        else if (model.includes('SERIES SE')) defaultImage = '/images/watches/iwatchseriesse.jpeg';
        else if (model.includes('ULTRA')) defaultImage = '/images/watches/iwatchseriesultra202249mm.jpg';
        
        watch.image = defaultImage;
        await watch.save();
        console.log(`Added default image for ${watch.model}`);
        updatedCount++;
      }
    }
    
    console.log(`\nUpdate complete! Updated ${updatedCount} watches.`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

fixWatchImages();