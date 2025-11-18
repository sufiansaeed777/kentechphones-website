const fs = require('fs');
const path = require('path');

// Read current tabData
const tabDataPath = path.join(__dirname, '../data/tabData.js');
const tabData = require('../data/tabData.js');

// Image mapping for tablets missing images
const imageMapping = {
  // iPad models
  'IPad 6th Gen': '/images/tablet/ipad6thgen.jpg',
  'IPad 8th Gen': '/images/tablet/ipad8thgen.webp',
  'IPad 9th Gen': '/images/tablet/ipad9thgen.webp',
  'IPad 10th Gen': '/images/tablet/ipad10thgen.webp',
  'IPad Pro 9.7': '/images/tablet/ipadpro9.7.jpg',
  'IPad Pro 10.5': '/images/tablet/ipadpro10.5.jpg',
  'IPad Pro 11 2nd Gen': '/images/tablet/ipadpro112ndgen.webp',
  'IPad Pro 11 3rd Gen': '/images/tablet/ipadpro113rdgen.jpg',
  'IPad 12.9 1ST Gen': '/images/tablet/ipad12.91stgen.jpg',
  'IPad Pro 12.9 2nd Gen': '/images/tablet/ipadpro12.92ndgen.webp',
  'IPad Pro 12.9 3rd Gen': '/images/tablet/ipadpro12.93rdgen.jpg',
  'IPad Pro 12.9″ 4th Gen': '/images/tablet/ipadpro12.94thgen.jpg',
  'IPad Pro 12.9 5th Gen': '/images/tablet/ipadpro12.95thgen.jpg',
  'iPad Air 4th Gen': '/images/tablet/ipadair.png', // Using generic air image
  'iPad Air 3rd Gen': '/images/tablet/ipadair.png',
  'iPad Air 2': '/images/tablet/ipadair2.webp',
  'iPad Air': '/images/tablet/ipadair.png',
  'IPad Mini 6': '/images/tablet/ipadmini6.webp',
  'IPad Mini 5': '/images/tablet/ipadmini5.webp',
  'IPad Mini 4': '/images/tablet/ipadmini4.webp',
  'IPad Mini 3': '/images/tablet/ipadmini3.webp',
  'IPad Mini 1 & 2': '/images/tablet/ipadmini2.jpg',
  
  // Samsung tablets
  'Samsung Galaxy Tab S7': '/images/tablet/samsunggalaxytabs6.webp', // Using S6 as placeholder
  'Samsung Tab A9 Plus': '/images/tablet/samsunggalaxytaba7.webp', // Using A7 as placeholder
  'Samsung Tab A7': '/images/tablet/samsunggalaxytaba7.webp',
  'Samsung Tab A7 Lite': '/images/tablet/samsunggalaxytaba7lite.webp',
  'SAMSUNG TAB A6 2019': '/images/tablet/samsunggalaxytaba6.jpg',
  'SAMSUNG TAB A6 T285': '/images/tablet/samsunggalaxytaba6.jpg',
  'SAMSUNG TAB A6 T295': '/images/tablet/samsunggalaxytaba6.jpg',
  'SAMSUNG TAB A6 T585': '/images/tablet/samsunggalaxytaba6.jpg',
  'Samsung Tab S6 Lite': '/images/tablet/samsunggalaxytabs6.webp',
};

// Update tabData with missing images
let updateCount = 0;
tabData.forEach(tablet => {
  if (!tablet.image || tablet.image === 'NO IMAGE') {
    const mappingKey = Object.keys(imageMapping).find(key => 
      tablet.model.includes(key)
    );
    
    if (mappingKey) {
      tablet.image = imageMapping[mappingKey];
      updateCount++;
      console.log(`Added image for ${tablet.brand} ${tablet.model}: ${tablet.image}`);
    }
  }
});

// Write updated data back to file
const newContent = `module.exports = ${JSON.stringify(tabData, null, 2)};`;
fs.writeFileSync(tabDataPath, newContent);

console.log(`\nTotal updates: ${updateCount}`);
console.log('tabData.js has been updated with missing images.');