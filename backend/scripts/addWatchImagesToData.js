const fs = require('fs');
const path = require('path');

// Image mapping based on actual files in /images/watches/
const imageMap = {
  'IWATCH SERIES 10 (46MM)': '/images/watches/iwatchseries945mm.jpg', // Using series 9 as placeholder
  'IWATCH SERIES 10 (42MM)': '/images/watches/iwatchseries941mm.jpg', // Using series 9 as placeholder
  'IWATCH SERIES ULTRA 2 2023 (49MM)': '/images/watches/iwatchseriesultra2202349mm.jpg',
  'IWATCH SERIES ULTRA 2022 (49MM)': '/images/watches/iwatchseriesultra202249mm.jpg',
  'IWATCH SERIES 9 (45MM)': '/images/watches/iwatchseries945mm.jpg',
  'IWATCH SERIES 9 (41MM)': '/images/watches/iwatchseries941mm.jpg',
  'IWATCH SERIES 8 (45MM)': '/images/watches/iwatchseries845mm.jpg',
  'IWATCH SERIES 8 (41MM)': '/images/watches/iwatchseries841mm.jpg',
  'IWATCH SERIES SE (44MM) 2ND GEN 2022': '/images/watches/iwatchseriesse44mm.jpg',
  'IWATCH SERIES SE (40MM) 2ND GEN 2022': '/images/watches/iwatchseriesse.jpeg',
  'IWATCH SERIES 7 (45MM)': '/images/watches/iwatchseries744mm.webp',
  'IWATCH SERIES 7 (41MM)': '/images/watches/iwatchseries7.jpg',
  'IWATCH SERIES SE (44MM) (1st Gen - 2020)': '/images/watches/iwatchseriesse44mm.jpg',
  'IWATCH SERIES SE (40MM) (1st Gen - 2020)': '/images/watches/iwatchseriesse.jpeg',
  'IWATCH SERIES 6 (44MM)': '/images/watches/iwatchseries644mm.png',
  'IWATCH SERIES 6 (40MM)': '/images/watches/iwatch series6.jpg',
  'IWATCH SERIES 5 (44MM)': '/images/watches/iwatchseries544mm.jpg',
  'IWATCH SERIES 5 (40MM)': '/images/watches/iwatchseries540mm.jpg',
  'IWATCH SERIES 4 (44MM)': '/images/watches/iwatchseries444mm.jpg',
  'IWATCH SERIES 4 (40MM)': '/images/watches/iwatchseries444mm.jpg',
  'IWATCH SERIES 3 (42MM)': '/images/watches/iwatchseries344mm.png',
  'IWATCH SERIES 3 (38MM)': '/images/watches/iwatchseries344mm.png',
  'IWATCH SERIES 3 (42MM) GPS + CELLULAR': '/images/watches/iwatchseries344mm.png',
  'IWATCH SERIES 3 38MM GPS + Cellular': '/images/watches/iwatchseries344mm.png',
  'IWATCH SERIES 2 (42MM)': '/images/watches/iwatch series6.jpg',
  'IWATCH SERIES 2 (38MM)': '/images/watches/iwatch series6.jpg',
  'IWATCH SERIES 1 (42MM)': '/images/watches/iwatch series6.jpg',
  'IWATCH SERIES 1 (38MM)': '/images/watches/iwatch series6.jpg'
};

// Read the current watchData.js file
const filePath = path.join(__dirname, '../data/watchData.js');
const fileContent = fs.readFileSync(filePath, 'utf8');

// Parse the data
const data = eval(fileContent);

// Add images to each watch
const updatedData = data.map(watch => {
  const image = imageMap[watch.model] || '/images/watches/iwatchseriesse.jpeg'; // Default image
  return {
    ...watch,
    image
  };
});

// Write back to file
const newContent = `module.exports = ${JSON.stringify(updatedData, null, 2)};`;
fs.writeFileSync(filePath, newContent);

console.log(`Successfully updated ${updatedData.length} watches with images!`);
console.log('Sample:', updatedData[0]);