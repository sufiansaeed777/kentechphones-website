const phoneData = require('../data/phoneData.js');
const fs = require('fs');
const path = require('path');

// Check Nokia, Motorola, and Oppo devices
const brands = ['Nokia', 'Motorola', 'Oppo'];
const missingByBrand = {};
const existingByBrand = {};

brands.forEach(brand => {
  missingByBrand[brand] = [];
  existingByBrand[brand] = [];
  
  phoneData.filter(p => p.brand === brand).forEach(phone => {
    if (phone.image) {
      const imagePath = path.join('../../frontend/public', phone.image);
      if (!fs.existsSync(imagePath)) {
        missingByBrand[brand].push({model: phone.model, image: phone.image, status: 'FILE_NOT_FOUND'});
      } else {
        existingByBrand[brand].push({model: phone.model, image: phone.image});
      }
    } else {
      missingByBrand[brand].push({model: phone.model, image: 'NO IMAGE', status: 'NO_IMAGE'});
    }
  });
});

// Show results
brands.forEach(brand => {
  console.log(`\n=== ${brand} Status ===`);
  console.log(`Total devices: ${phoneData.filter(p => p.brand === brand).length}`);
  console.log(`With images: ${existingByBrand[brand].length}`);
  console.log(`Missing images: ${missingByBrand[brand].length}`);
  
  if (missingByBrand[brand].length > 0) {
    console.log(`\nMissing:`);
    missingByBrand[brand].forEach(p => console.log(`  ${p.model} - ${p.image} [${p.status}]`));
  }
});