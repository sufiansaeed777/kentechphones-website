const fs = require('fs');
const path = require('path');

// Read current phoneData
const phoneDataPath = path.join(__dirname, '../data/phoneData.js');
const phoneData = require('../data/phoneData.js');

// Image mapping for devices missing images - using actual filenames
const imageMapping = {
  // Nokia devices - fixing case sensitivity
  'Nokia 8.1': '/images/NOKIA/nokia8.1.avif',
  'Nokia 7.2': '/images/NOKIA/nokia7.2.avif',
  'Nokia 7.1': '/images/NOKIA/nokia7.1.avif',
  'Nokia 7': '/images/NOKIA/nokia7.2.avif', // Using 7.2 as placeholder
  'Nokia 6.2': '/images/NOKIA/nokia6.2.avif',
  'Nokia 6.1': '/images/NOKIA/nokia6.1.avif',
  'Nokia 6': '/images/NOKIA/nokia6.avif',
  'Nokia 5.4': '/images/NOKIA/nokia5.4.avif',
  'Nokia 5.1 plus': '/images/NOKIA/nokia5.1plusnew.avif',
  'Nokia 5.1': '/images/NOKIA/nokia5.1.avif',
  'Nokia 5': '/images/NOKIA/nokia5.avif',
  'Nokia 4.2': '/images/NOKIA/nokia4.2.avif',
  'Nokia 3.4': '/images/NOKIA/nokia3.4.avif',
  'Nokia 3.2': '/images/NOKIA/nokia3.2.avif',
  'Nokia 3.1 plus': '/images/NOKIA/nokia3.1plus.avif',
  'Nokia 3': '/images/NOKIA/nokia3.avif',
  'Nokia 2.4': '/images/NOKIA/nokia2.avif', // Using 2 as placeholder
  'Nokia 2.3': '/images/NOKIA/nokia2.3new.avif',
  'Nokia 2.2': '/images/NOKIA/nokia2.2.avif',
  'Nokia 2': '/images/NOKIA/nokia2.avif',
  'Nokia 1': '/images/NOKIA/nokia2.avif', // Using 2 as placeholder
  'Nokia x7': '/images/NOKIA/NOKIAX7.avif',
  'Nokia x6': '/images/NOKIA/nokiax6.avif',
  'Nokia x20': '/images/NOKIA/NOKIAX20.avif',
  'Nokia G22': '/images/NOKIA/NOKIAG22.avif',
  'Nokia G21': '/images/NOKIA/NOKIAG21.avif',
  'Nokia G10': '/images/NOKIA/NOKIAG10.avif',
  'Nokia G50': '/images/NOKIA/NOKIAG50.avif',
  'Nokia C30': '/images/NOKIA/NOKIAC30.avif',
  'Nokia C21 plus': '/images/NOKIA/NOKIAC21PLUS.avif',
  'Nokia C01 plus': '/images/NOKIA/NOKIAC01PLUS.avif',
  'Nokia C22': '/images/NOKIA/NOKIAC22.avif',
  'Nokia C32': '/images/NOKIA/NOKIAC32.avif',
  'Nokia C12': '/images/NOKIA/NOKIAC12.avif',
  'Nokia C210': '/images/NOKIA/NOKIAC210.avif',
  
  // Motorola devices - using actual filenames
  'Motorola G34': '/images/MOTROLA/MOTOG34.avif',
  'Motorola G62': '/images/MOTROLA/MOTOG62.avif',
  'Motorola G04': '/images/MOTROLA/motog04new.avif',
  'Motorola G84': '/images/MOTROLA/MOTOG84.avif',
  'Motorola G 5g (2024)': '/images/MOTROLA/motog5g2024.webp',
  'Motorola G54': '/images/MOTROLA/MOTOG54.avif',
  'Motorola e20': '/images/MOTROLA/MOTOE20.avif',
  'Motorola G30': '/images/MOTROLA/MOTOG34.avif', // Using G34 as placeholder
  'Motorola E40': '/images/MOTROLA/MOTOE40.avif',
  'Motorola G7': '/images/MOTROLA/MOTOG7.avif',
  'Motorola G7 plus': '/images/MOTROLA/MOTOG7PLUS.avif',
  'Motorola G8': '/images/MOTROLA/MOTOG8.avif',
  'Motorola G8 play': '/images/MOTROLA/MOTOG8PLAY.avif',
  'Motorola G8 plus': '/images/MOTROLA/motog8plus.jpeg',
  'Motorola G9': '/images/MOTROLA/MOTOG9.avif',
  'Motorola G9 play': '/images/MOTROLA/motog9play.avif',
  'Motorola E13': '/images/MOTROLA/MOTOE13.avif',
  'Motorola E22': '/images/MOTROLA/MOTOE20.avif', // Using E20 as placeholder
  'Motorola G22': '/images/MOTROLA/MOTOG5G2023.avif', // Using G5G 2023 as placeholder
  'Motorola G42': '/images/MOTROLA/MOTOG54.avif', // Using G54 as placeholder
  'Motorola G52': '/images/MOTROLA/MOTOG54.avif', // Using G54 as placeholder
  'Motorola G53': '/images/MOTROLA/MOTOG54.avif', // Using G54 as placeholder
  'Motorola G200': '/images/MOTROLA/MOTROLAEDGE.avif', // Using Edge as placeholder
  'Motorola G70': '/images/MOTROLA/motog73.avif', // Using G73
  'Motorola G60 s': '/images/MOTROLA/MOTOG62.avif',
  'Motorola G9 plus': '/images/MOTROLA/motog9plus.avif',
  'Motorola G9 power': '/images/MOTROLA/motog9power.jpeg',
  'Motorola C': '/images/MOTROLA/motoc.jpeg',
  'Motorola E5': '/images/MOTROLA/motoe5.jpeg',
  'Motorola E5 play': '/images/MOTROLA/moto5play.jpeg',
  'Motorola E5 go': '/images/MOTROLA/motoe5.jpeg',
  'Motorola E6': '/images/MOTROLA/motoe6.webp',
  'Motorola E6 plus': '/images/MOTROLA/motoe6plus.webp',
  'Motorola E6 s': '/images/MOTROLA/MOTOE6.avif',
  'Motorola E7': '/images/MOTROLA/MOTOE6.avif', // Using E6 as placeholder
  'Motorola E7 plus': '/images/MOTROLA/MOTOE6.avif', // Using E6 as placeholder
  'Motorola E7 i': '/images/MOTROLA/MOTOE6.avif', // Using E6 as placeholder
  'Motorola G10': '/images/MOTROLA/MOTOG9.avif', // Using G9 as placeholder
  'Motorola G100': '/images/MOTROLA/MOTROLAEDGE.avif', // Using Edge as placeholder
  'Motorola G50': '/images/MOTROLA/MOTOG54.avif', // Using G54 as placeholder
  'Motorola G6 play': '/images/MOTROLA/MOTOE6.avif',
  'Motorola G7 play': '/images/MOTROLA/MOTOG7.avif',
  'Motorola G5 plus': '/images/MOTROLA/MOTOG5G2023.avif', // Using G5G as placeholder
  'Motorola G 5g plus': '/images/MOTROLA/MOTOG5G2023.avif',
  'Motorola G8 power': '/images/MOTROLA/MOTOGPOWER2021.avif',
  'Motorola E14': '/images/MOTROLA/MOTOE14.avif',
  'Motorola G35': '/images/MOTROLA/motog35.avif',
  'Motorola G24': '/images/MOTROLA/motog24.avif',
  'Motorola edge': '/images/MOTROLA/MOTROLAEDGE.avif',
  'Motorola G power 2021': '/images/MOTROLA/MOTOGPOWER2021.avif',
  'Motorola G power 5G': '/images/MOTROLA/MOTOGPOWER5G.avif',
  
  // Oppo devices - fixing paths
  'Oppo A96': '/images/oppo/oppoa96.avif',
  'Oppo A94 4g': '/images/oppo/oppoa944g.avif',
  'Oppo A77 5g': '/images/oppo/oppoa775g.avif',
  'Oppo A76': '/images/oppo/oppoa76.avif',
  'Oppo A74 5g': '/images/oppo/oppoa745g.avif',
  'Oppo A74 4g': '/images/oppo/oppoa744gorignal.avif',
  'Oppo A73 5g': '/images/oppo/oppoa735g.avif',
  'Oppo A59': '/images/oppo/oppoa59.avif',
  'Oppo Realme 8 5g': '/images/oppo/oppoa745g.avif', // Using A74 5G as placeholder
  'Oppo A72': '/images/oppo/oppoa72.avif',
  'Oppo A53': '/images/oppo/oppoa53v2.avif',
  'Oppo AX7': '/images/oppo/OppoAX7Pro.avif',
  'Oppo A77': '/images/oppo/oppoa77.avif',
};

// Update phoneData with missing images
let updateCount = 0;
phoneData.forEach(phone => {
  // Check if it's one of our target brands
  if (['Nokia', 'Motorola', 'Oppo'].includes(phone.brand)) {
    // Check for exact model match first
    let mappingKey = Object.keys(imageMapping).find(key => 
      phone.model === key
    );
    
    // If no exact match, try partial match
    if (!mappingKey) {
      mappingKey = Object.keys(imageMapping).find(key => {
        const brandPrefix = phone.brand + ' ';
        const modelWithoutBrand = phone.model.replace(brandPrefix, '');
        return modelWithoutBrand === key || key === modelWithoutBrand;
      });
    }
    
    if (mappingKey && (!phone.image || phone.image === 'NO IMAGE' || !fs.existsSync(path.join('../../frontend/public', phone.image)))) {
      phone.image = imageMapping[mappingKey];
      updateCount++;
      console.log(`Added image for ${phone.brand} ${phone.model}: ${phone.image}`);
    }
  }
});

// Write updated data back to file
const newContent = `module.exports = ${JSON.stringify(phoneData, null, 2)};`;
fs.writeFileSync(phoneDataPath, newContent);

console.log(`\nTotal updates: ${updateCount}`);
console.log('phoneData.js has been updated with missing images.');