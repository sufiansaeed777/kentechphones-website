const mongoose = require('mongoose');
const Phone = require('../models/Phone');
require('dotenv').config();

// Image mapping for iPhones
const imageMap = {
  'iPhone 16 pro max': '/images/I-Phones/I-Phones/iphone-16-pro-max.avif',
  'iPhone 16 pro': '/images/I-Phones/I-Phones/iphone-16-pro.avif',
  'iPhone 16 plus': '/images/I-Phones/I-Phones/iphone-16-plus.avif',
  'iPhone 16': '/images/I-Phones/I-Phones/iphone16_1.avif',
  'iPhone 15 pro max': '/images/I-Phones/I-Phones/iphone-15-pro-max.avif',
  'iPhone 15 Pro': '/images/I-Phones/I-Phones/iphone-15-pro.avif',
  'iPhone 15 plus': '/images/I-Phones/I-Phones/iphone-15-plus.avif',
  'iPhone 15': '/images/I-Phones/I-Phones/IPHONE15.avif',
  'iPhone 14 pro max': '/images/I-Phones/I-Phones/IPHONE14PROMAX.avif',
  'iPhone 14 pro': '/images/I-Phones/I-Phones/iphone14pro.avif',
  'iPhone 14 plus': '/images/I-Phones/I-Phones/iphone14plus.avif',
  'iPhone 14': '/images/I-Phones/I-Phones/iphone-14.avif',
  'iPhone 13 pro max': '/images/I-Phones/I-Phones/iphone-13-pro-max.avif',
  'iPhone 13 pro': '/images/I-Phones/I-Phones/iphone-13-pro.avif',
  'iPhone 13': '/images/I-Phones/I-Phones/IPHONE13.avif',
  'iPhone 13 mini': '/images/I-Phones/I-Phones/iphone-13-mini.avif',
  'iPhone SE 3 (2022)': '/images/I-Phones/I-Phones/iphonese32022.avif',
  'iPhone 12 pro max': '/images/I-Phones/I-Phones/IPHONE12PROMAX.avif',
  'iPhone 12 pro': '/images/I-Phones/I-Phones/iphone12pro.avif',
  'iPhone 12': '/images/I-Phones/I-Phones/iphone-12.avif',
  'iPhone 12 mini': '/images/I-Phones/I-Phones/iphone-12-mini.avif',
  'iPhone SE (2nd generation)': '/images/I-Phones/I-Phones/IPHONESE22022.avif',
  'iPhone 11 pro max': '/images/I-Phones/I-Phones/iphone-11-pro-max.avif',
  'iPhone 11 pro': '/images/I-Phones/I-Phones/iphone11pro.avif',
  'iPhone 11': '/images/I-Phones/I-Phones/IPHONE11.avif',
  'iPhone XS Max': '/images/I-Phones/I-Phones/iphonexsmax.jpeg',
  'iPhone XS': '/images/I-Phones/I-Phones/IPHONEXS.avif',
  'iPhone XR': '/images/I-Phones/I-Phones/iphone-xr.avif',
  'iPhone X': '/images/I-Phones/I-Phones/iphone-x.avif',
  'iPhone 8 plus': '/images/I-Phones/I-Phones/iphone8plus.jpeg',
  'iPhone 8': '/images/I-Phones/I-Phones/iphone8.avif',
  'iPhone 7 plus': '/images/I-Phones/I-Phones/iphone-7-plus.avif',
  'iPhone 7': '/images/I-Phones/I-Phones/iphone-7.avif',
  'iPhone 6s plus': '/images/I-Phones/I-Phones/iphone-6s-plus.avif',
  'iPhone 6s': '/images/I-Phones/I-Phones/iphone-6.avif',
  'iPhone 6 plus': '/images/I-Phones/I-Phones/iphone-6.avif',
  'iPhone 6': '/images/I-Phones/I-Phones/iphone-6.avif',
  'iPhone 5c': '/images/I-Phones/I-Phones/iphone-5c.avif',
  'iPhone 5s': '/images/I-Phones/I-Phones/iphone-5c.avif',
  'iPhone 5': '/images/I-Phones/I-Phones/iphone-5c.avif',
  'iPhone 4s': '/images/I-Phones/I-Phones/iphone-4.avif',
  'iPhone 4': '/images/I-Phones/I-Phones/iphone-4.avif'
};

const updatePhoneImages = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gadgets-xperts', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');

    // Update each phone with its corresponding image
    for (const [model, image] of Object.entries(imageMap)) {
      const result = await Phone.updateOne(
        { model: model },
        { $set: { image: image } }
      );
      if (result.modifiedCount > 0) {
        console.log(`Updated ${model} with image ${image}`);
      }
    }

    console.log('Phone images updated successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error updating phone images:', error);
    process.exit(1);
  }
};

updatePhoneImages();