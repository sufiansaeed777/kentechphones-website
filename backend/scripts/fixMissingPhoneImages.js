const fs = require('fs');
const path = require('path');

// Read current phoneData
const phoneDataPath = path.join(__dirname, '../data/phoneData.js');
const phoneData = require('../data/phoneData.js');

// Image mapping for devices missing images
const imageMapping = {
  // Samsung Galaxy S series
  'Galaxy S10 5g': '/images/samsung/galaxys10.avif',
  'Galaxy S10 e': '/images/samsung/galaxys10e.avif',
  'Galaxy S6 edge': '/images/samsung/galaxys7edge.avif', // Using S7 edge as placeholder
  'Galaxy note 10 plus 5g': '/images/samsung/samsunggalaxynote10.avif',
  
  // Samsung A series (using exact filenames found)
  'Samsung A73': '/images/samsung/a73.jpg',
  'Samsung A72': '/images/samsung/a72.webp',
  'Samsung A71': '/images/samsung/a71.webp',
  'Samsung A70': '/images/samsung/a70.webp',
  'Samsung A55': '/images/samsung/a55.jpeg',
  'Samsung A54': '/images/samsung/a54.jpg',
  'Samsung A53': '/images/samsung/a53.webp',
  'Samsung A52s 5G': '/images/samsung/a52s_5g.jpeg',
  'Samsung A52 4G': '/images/samsung/a52_4g.jpeg',
  'Samsung A51 5G': '/images/samsung/a51.jpg',
  'Samsung A50': '/images/samsung/a50.jpeg',
  'Samsung A42 5G': '/images/samsung/a42_5g.jpeg',
  'Samsung A41': '/images/samsung/a41.jpg',
  'Samsung A40': '/images/samsung/a40.jpg',
  'Samsung A35': '/images/samsung/a35.jpeg',
  'Samsung A34 5G': '/images/samsung/a34_5g.jpeg',
  'Samsung A33 5G': '/images/samsung/a33.webp',
  'Samsung A32 4G': '/images/samsung/a32_4g.jpeg',
  'Samsung A31': '/images/samsung/a31.jpeg',
  'Samsung A30': '/images/samsung/a30.png',
  'Samsung A25': '/images/samsung/a25.webp',
  'Samsung A24': '/images/samsung/a24.webp',
  'Samsung A23': '/images/samsung/a23.jpg',
  'Samsung A22 5G': '/images/samsung/a22_5g.jpeg',
  'Samsung A22 4G': '/images/samsung/a22_4g.jpeg',
  'Samsung A21s': '/images/samsung/a21s.jpeg',
  'Samsung A74': '/images/samsung/a74.jpg',
  
  // Samsung Z series
  'Samsung  Z Fold 6': '/images/samsung/zfold6.jpg',
  'Samsung  Z Fold 5': '/images/samsung/zfold5.jpg',
  'Samsung  Z Fold 4': '/images/samsung/zfold4.webp',
  'Samsung  Z Fold 3': '/images/samsung/zfold3.jpg',
  'Samsung  Z Fold 2': '/images/samsung/zfold2.avif',
  'Samsung  Z Fold 1': '/images/samsung/zfold1.webp',
  'Samsung  Z flip 6': '/images/samsung/zflip6.jpg',
  'Samsung  Z flip 5': '/images/samsung/zflip5.jpg',
  'Samsung  Z flip 4': '/images/samsung/zflip4.webp',
  'Samsung  Z flip 3': '/images/samsung/zflip3.jpg',
  'Samsung  Z flip 2': '/images/samsung/zflip2.avif',
  'Samsung  Z flip 1': '/images/samsung/zflip1.jpg',
  
  // Samsung J series
  'Samsung J6': '/images/samsung/galaxyj6.webp',
  'Samsung J5 2017': '/images/samsung/galaxyj52017.avif',
  'Samsung J5': '/images/samsung/galaxyj5.jpg',
  'Samsung J4': '/images/samsung/j4.jpeg',
  
  // Google Pixel
  'Google Pixel 5a': '/images/GOOGLEPIXEL/googlepixel5a.avif',
  'Google Pixel 5': '/images/GOOGLEPIXEL/googlepixel5.avif',
  'Google Pixel 4a 5G': '/images/GOOGLEPIXEL/googlepixel4a5gnew.avif',
  'Google Pixel 4a': '/images/GOOGLEPIXEL/googlepixel4anew.avif',
  'Google Pixel 4 XL': '/images/GOOGLEPIXEL/googlepixel4xl (2).avif',
  'Google Pixel 4': '/images/GOOGLEPIXEL/googlepixel4.avif',
  'Google Pixel 3a XL': '/images/GOOGLEPIXEL/GOOGLEPIXEL3AXL.avif',
  'Google Pixel 3a': '/images/GOOGLEPIXEL/googlepixel3a.avif',
  'Google Pixel 3 XL': '/images/GOOGLEPIXEL/GOOGLEPIXEL3XL.avif',
  'Google Pixel 3': '/images/GOOGLEPIXEL/pixel3.avif',
  'Google Pixel 2 XL': '/images/GOOGLEPIXEL/GOOGLEPIXEL2XL.avif',
  'Google Pixel 2': '/images/GOOGLEPIXEL/GOOGLEPIXEL2.avif',
  
  // Nokia
  'Nokia 8.1': '/images/NOKIA/nokia8.1.avif',
  'Nokia 7.2': '/images/NOKIA/nokia7.2.avif',
  'Nokia 7.1': '/images/NOKIA/nokia7.1.avif',
  'Nokia 6.2': '/images/NOKIA/nokia6.2.avif',
  'Nokia 6.1': '/images/NOKIA/nokia6.1.avif',
  'Nokia 6': '/images/NOKIA/nokia6.avif',
  'Nokia 5.4': '/images/NOKIA/nokia5.4.avif',
  'Nokia 5.1 Plus': '/images/NOKIA/nokia5.1plusnew.avif',
  'Nokia 5.1': '/images/NOKIA/nokia5.1.avif',
  'Nokia 5': '/images/NOKIA/nokia5.avif',
  'Nokia 4.2': '/images/NOKIA/nokia4.2.avif',
  'Nokia 3.4': '/images/NOKIA/nokia3.4.avif',
  'Nokia 3.2': '/images/NOKIA/nokia3.2.avif',
  'Nokia 3.1 Plus': '/images/NOKIA/nokia3.1plus.avif',
  'Nokia 3': '/images/NOKIA/nokia3.avif',
  'Nokia 2.3': '/images/NOKIA/nokia2.3new.avif',
  'Nokia 2.2': '/images/NOKIA/nokia2.2.avif',
  'Nokia 2': '/images/NOKIA/nokia2.avif',
  
  // Motorola - need to check actual filenames
  'Motorola G9 Plus': '/images/MOTROLA/motog9plus.avif',
  'Motorola G9 play': '/images/MOTROLA/motog9play.avif',
  'Motorola G9 Power': '/images/MOTROLA/motog9power.jpeg',
  'Motorola G8 Plus': '/images/MOTROLA/motog8plus.jpeg',
  'Motorola G8 play': '/images/MOTROLA/MOTOG8PLAY.avif',
  'Motorola G7 Plus': '/images/MOTROLA/MOTOG7PLUS.avif',
  'Motorola G7': '/images/MOTROLA/MOTOG7.avif',
  'Motorola G6': '/images/MOTROLA/MOTOE6.avif',
  'Motorola G5 play': '/images/MOTROLA/moto5play.jpeg',
  'Motorola E6 Plus': '/images/MOTROLA/motoe6plus.webp',
  'Motorola E6': '/images/MOTROLA/motoe6.webp',
  'Motorola E5': '/images/MOTROLA/motoe5.jpeg',
  'Motorola C': '/images/MOTROLA/motoc.jpeg',
  
  // OnePlus
  'OnePlus nord 2': '/images/ONEPLUS/oneplusnord.avif',
  'OnePlus nord': '/images/ONEPLUS/oneplusnord.avif',
  'OnePlus 9 pro': '/images/ONEPLUS/oneplus9.avif',
  'OnePlus 9': '/images/ONEPLUS/oneplus9.avif',
  'OnePlus 8t': '/images/ONEPLUS/oneplus8t.avif',
  'OnePlus 1': '/images/ONEPLUS/oneplus1.webp',
  
  // Oppo
  'Oppo A59': '/images/oppo/oppoa59.jpeg',
  'Oppo A73 5G': '/images/oppo/oppoa73_5g.jpeg',
  'Oppo A76': '/images/oppo/oppoa_76.jpeg',
  'Oppo A77 5G': '/images/oppo/oppoa775g.avif',
  'Oppo A78 4G': '/images/oppo/oppoa744gorignal.avif',
  'Oppo A78 5G': '/images/oppo/oppoa745g.avif',
  'Oppo A94 4G': '/images/oppo/oppoa944g.avif',
  'Oppo A96': '/images/oppo/oppoa96.avif',
  
  // Xiaomi Redmi
  'Xiaomi Redmi Note 13 5G': '/images/redmi/redmi/redmenote135g.avif',
  'Xiaomi Redmi Note 13 4G': '/images/redmi/redmi/redmenote134g.avif',
  'Xiaomi Redmi Note 12': '/images/redmi/redmi/redminote12.avif',
  'Xiaomi Redmi Note 11 Pro': '/images/redmi/redmi/redmmenote11pro.avif',
  'Xiaomi Redmi Note 11s': '/images/redmi/redmi/redminote11s.avif',
  'Xiaomi Redmi Note 11': '/images/redmi/redmi/redminote11.avif',
  'Xiaomi Redmi Note 10s': '/images/redmi/redmi/redmenote10s.avif',
  'Xiaomi Redmi Note 10 Pro 4G': '/images/redmi/redmi/redminote10pro4g.avif',
  'Xiaomi Redmi Note 9': '/images/redmi/redmi/redminote9.avif',
  'Xiaomi Redmi Note 8': '/images/redmi/redmi/xiominote8.avif',
  'Xiaomi Redmi Note 7': '/images/redmi/redmi/redminote7.avif',
  
  // Huawei
  'Huawei Y9a': '/images/HUAWEI/HUAWEI/huaweiy9a.avif',
  'Huawei Y9s': '/images/HUAWEI/HUAWEI/huaweiy9s.avif',
  'Huawei Y9': '/images/HUAWEI/HUAWEI/huaweiy9.avif',
  'Huawei Y70 lite': '/images/HUAWEI/HUAWEI/huaweiy70lite.avif',
  'Huawei Y6': '/images/HUAWEI/HUAWEI/huaweiy6.avif',
  'Huawei X8': '/images/HUAWEI/HUAWEI/huaweix8.avif',
  'Huawei X8a': '/images/HUAWEI/HUAWEI/huaweix8a.avif',
  'Huawei X9': '/images/HUAWEI/HUAWEI/huaweix9.avif',
  'Huawei X9a': '/images/HUAWEI/HUAWEI/huaweix9a.avif',
  'Huawei P60 Pro': '/images/HUAWEI/HUAWEI/huaweip60pro.avif',
  'Huawei P50 Pro': '/images/HUAWEI/HUAWEI/huaweip50pro.avif',
  'Huawei P30 Pro': '/images/HUAWEI/HUAWEI/huaweip30pro.avif',
  'Huawei P30 lite': '/images/HUAWEI/HUAWEI/huaweip30lite.avif',
  'Huawei P30': '/images/HUAWEI/HUAWEI/huaweip30.avif',
  'Huawei P20 Pro': '/images/HUAWEI/HUAWEI/huaweip20pro.avif',
  'Huawei P20 lite': '/images/HUAWEI/HUAWEI/huaweip20lite.avif',
  'Huawei P20': '/images/HUAWEI/HUAWEI/huaweip20.avif',
  'Huawei Mate 20': '/images/HUAWEI/HUAWEI/huaweimate20.avif',
};

// Update phoneData with missing images
let updateCount = 0;
phoneData.forEach(phone => {
  if (!phone.image || phone.image === 'NO IMAGE') {
    const mappingKey = Object.keys(imageMapping).find(key => 
      phone.model.toLowerCase().includes(key.toLowerCase())
    );
    
    if (mappingKey) {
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