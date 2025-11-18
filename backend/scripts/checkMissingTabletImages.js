const tabData = require('../data/tabData.js');
const fs = require('fs');
const path = require('path');

// Check which images don't exist
const missingImages = [];

tabData.forEach(tablet => {
  if (tablet.image) {
    const imagePath = path.join('../../frontend/public', tablet.image);
    if (!fs.existsSync(imagePath)) {
      missingImages.push({brand: tablet.brand, model: tablet.model, image: tablet.image});
    }
  } else {
    missingImages.push({brand: tablet.brand, model: tablet.model, image: 'NO IMAGE'});
  }
});

console.log('=== MISSING TABLET IMAGES ===');
console.log('Total missing:', missingImages.length);
missingImages.forEach(t => console.log(`${t.brand} ${t.model} - ${t.image}`));