const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mernwebsite')
  .then(async () => {
    const Phone = require('../models/Phone');
    const phones = await Phone.find({}).select('brand model');
    
    console.log('TOTAL PHONES IN DATABASE:', phones.length);
    
    // Group by brand
    const phonesByBrand = {};
    phones.forEach(phone => {
      if (!phonesByBrand[phone.brand]) {
        phonesByBrand[phone.brand] = [];
      }
      phonesByBrand[phone.brand].push(phone.model);
    });
    
    console.log('\nPHONES BY BRAND:');
    const brands = Object.keys(phonesByBrand).sort();
    brands.forEach(brand => {
      console.log(`  ${brand}: ${phonesByBrand[brand].length} models`);
    });
    
    // Write all phones to file for testing
    const fs = require('fs');
    const allPhones = [];
    
    brands.forEach(brand => {
      phonesByBrand[brand].forEach(model => {
        allPhones.push({ brand, model });
      });
    });
    
    fs.writeFileSync('/tmp/all_phones.json', JSON.stringify(allPhones, null, 2));
    console.log(`\nWrote ${allPhones.length} phones to /tmp/all_phones.json`);
    
    // Show all models
    console.log('\n=== ALL PHONE MODELS ===\n');
    brands.forEach(brand => {
      console.log(`\n${brand} (${phonesByBrand[brand].length} models):`);
      phonesByBrand[brand].forEach(model => {
        console.log(`  - ${model}`);
      });
    });
    
    process.exit(0);
  })
  .catch(err => {
    console.error('Error:', err);
    process.exit(1);
  });