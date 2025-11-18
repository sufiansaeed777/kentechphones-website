const fs = require('fs');
const path = require('path');

// Read current phoneData
const phoneDataPath = path.join(__dirname, '../data/phoneData.js');
const phoneData = require('../data/phoneData.js');

// Image mapping for Oppo devices
const imageMapping = {
  'A96': '/images/oppo/oppoa96.avif',
  'A94 4g': '/images/oppo/oppoa944g.avif',
  'A77 5g': '/images/oppo/oppoa775g.avif',
  'A76': '/images/oppo/oppoa76.avif',
  'A74 5g': '/images/oppo/oppoa745g.avif',
  'A74 4g': '/images/oppo/oppoa744gorignal.avif',
  'A73 5g': '/images/oppo/oppoa735g.avif',
  'A59': '/images/oppo/oppoa59.avif',
  'Realme 8 5g': '/images/oppo/oppoa745g.avif', // Using A74 5G as placeholder
  'A72': '/images/oppo/oppoa72.avif',
  'A53': '/images/oppo/oppoa53v2.avif',
  'AX7': '/images/oppo/OppoAX7Pro.avif',
  'A77': '/images/oppo/oppoa77.avif',
};

// Update phoneData with missing/incorrect images for Oppo
let updateCount = 0;
phoneData.forEach(phone => {
  if (phone.brand === 'Oppo') {
    const newImage = imageMapping[phone.model];
    
    if (newImage && phone.image !== newImage) {
      phone.image = newImage;
      updateCount++;
      console.log(`Updated image for ${phone.brand} ${phone.model}: ${phone.image}`);
    }
  }
});

// Write updated data back to file
const newContent = `module.exports = ${JSON.stringify(phoneData, null, 2)};`;
fs.writeFileSync(phoneDataPath, newContent);

console.log(`\nTotal updates: ${updateCount}`);
console.log('phoneData.js has been updated with Oppo images.');