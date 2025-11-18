const mongoose = require('mongoose');
const Phone = require('../models/Phone');
const Tablet = require('../models/Tablet');
const Watch = require('../models/Watch');
const Console = require('../models/Console');
require('dotenv').config();

// Image mappings for all devices
const phoneImageMap = {
  // Apple iPhones (already done)
  'iPhone 16 pro max': '/images/I-Phones/I-Phones/iphone-16-pro-max.avif',
  'iPhone 16 pro': '/images/I-Phones/I-Phones/iphone-16-pro.avif',
  'iPhone 16 plus': '/images/I-Phones/I-Phones/iphone-16-plus.avif',
  'iPhone 16': '/images/I-Phones/I-Phones/iphone16_1.avif',
  
  // Samsung phones
  'Galaxy S24 Ultra': '/images/samsung/samsungs24ultra.avif',
  'Galaxy S24 Plus': '/images/samsung/samsungs24plus.avif',
  'Galaxy S24': '/images/samsung/samsungs24.avif',
  'Galaxy S23 Ultra': '/images/samsung/galaxys23ultra.avif',
  'Galaxy S23 Plus': '/images/samsung/galaxys23plus.avif',
  'Galaxy S23': '/images/samsung/galaxys23.avif',
  'Galaxy S22 Ultra': '/images/samsung/galaxys22ultra.avif',
  'Galaxy S22 Plus': '/images/samsung/galaxys22plus.avif',
  'Galaxy S22': '/images/samsung/galaxys22.avif',
  'Galaxy S21 Ultra': '/images/samsung/galaxys21ultra.avif',
  'Galaxy S21 Plus': '/images/samsung/samsungs21plus.avif',
  'Galaxy S21': '/images/samsung/samsungs21.avif',
  'Galaxy S21 FE': '/images/samsung/galaxys21fe.avif',
  'Galaxy S20 Ultra': '/images/samsung/galaxys20ultra.avif',
  'Galaxy S20 Plus': '/images/samsung/samsungs20plus.avif',
  'Galaxy S20': '/images/samsung/Samsung-Galaxy-S21 plus.avif',
  'Galaxy S20 FE': '/images/samsung/galaxys20fe.avif',
  'Galaxy S10 Plus': '/images/samsung/galaxys10plus.avif',
  'Galaxy S10': '/images/samsung/galaxys10.avif',
  'Galaxy S10e': '/images/samsung/galaxys10e.avif',
  'Galaxy S10 Lite': '/images/samsung/galaxys10lite.avif',
  'Galaxy S9 Plus': '/images/samsung/samsungs9plus.avif',
  'Galaxy S9': '/images/samsung/galaxys9.avif',
  'Galaxy S8 Plus': '/images/samsung/galaxys8plus.avif',
  'Galaxy S8': '/images/samsung/galaxys8.avif',
  'Galaxy Note 20 Ultra': '/images/samsung/galaxynote20ultra.jpg',
  'Galaxy Note 20': '/images/samsung/galaxynote20.jpg',
  'Galaxy Note 10': '/images/samsung/samsunggalaxynote10.avif',
  'Galaxy Note 10 Lite': '/images/samsung/GALAXYNOTE10LITE.avif',
  'Galaxy Note 9': '/images/samsung/galaxynote9.avif',
  'Galaxy Note 8': '/images/samsung/GALAXYNOTE8.avif',
  'Galaxy Z Flip 6': '/images/samsung/zflip6.avif',
  'Galaxy Z Flip 5': '/images/samsung/zflip5.jpg',
  'Galaxy Z Flip 4': '/images/samsung/zflip4.webp',
  'Galaxy Z Flip 3': '/images/samsung/zflip3.jpg',
  'Galaxy Z Fold 6': '/images/samsung/zfold6.jpg',
  'Galaxy Z Fold 5': '/images/samsung/zfold5.jpg',
  'Galaxy Z Fold 4': '/images/samsung/zfold4.webp',
  'Galaxy Z Fold 3': '/images/samsung/zfold3.jpg',
  'Samsung A55': '/images/samsung/a55.jpeg',
  'Samsung A54': '/images/samsung/a54.jpg',
  'Samsung A53': '/images/samsung/a53.webp',
  'Samsung A52s 5G': '/images/samsung/a52s5g.avif',
  'Samsung A52': '/images/samsung/a52_4g.avif',
  'Samsung A51': '/images/samsung/a51.jpg',
  'Samsung A50': '/images/samsung/a50.avif',
  'Samsung A35': '/images/samsung/a35.jpeg',
  'Samsung A34 5G': '/images/samsung/a34_5g.avif',
  'Samsung A33': '/images/samsung/a33.webp',
  'Samsung A32 5G': '/images/samsung/SAMSUNGA325G.avif',
  'Samsung A32': '/images/samsung/a32_4g.avif',
  'Samsung A31': '/images/samsung/a31.avif',
  'Samsung A30': '/images/samsung/a30.png',
  'Samsung A25': '/images/samsung/a25.webp',
  'Samsung A24': '/images/samsung/a24.webp',
  'Samsung A23': '/images/samsung/a23.jpg',
  'Samsung A22 5G': '/images/samsung/a22_5g.jpeg',
  'Samsung A22 4G': '/images/samsung/a22_4g.avif',
  'Samsung A21s': '/images/samsung/a21s.jpeg',
  'Samsung A20': '/images/samsung/SAMSUNGA20.avif',
  'Samsung A20e': '/images/samsung/SAMSUNGA20E.avif',
  'Samsung A20s': '/images/samsung/SAMSUNGA20S.avif',
  'Samsung A15 5G': '/images/samsung/SAMSUNGA155G.avif',
  'Samsung A15': '/images/samsung/SAMSUNGA15.avif',
  'Samsung A14': '/images/samsung/SAMSUNGA14.avif',
  'Samsung A13': '/images/samsung/SAMSUNGA13.avif',
  'Samsung A12': '/images/samsung/SAMSUNGA12.avif',
  'Samsung A11': '/images/samsung/SAMSUNGA11.avif',
  'Samsung A10s': '/images/samsung/SAMSUNGA10S.avif',
  'Samsung A05s': '/images/samsung/SAMSUNGA05S.avif',
  'Samsung A04s': '/images/samsung/SAMSUNG A04S.avif',
  'Samsung A04': '/images/samsung/SAMSUNGA04.avif',
  'Samsung A03s': '/images/samsung/SAMSUNGA03S.avif',
  
  // Google Pixel phones
  'Google Pixel 9 Pro XL': '/images/GOOGLEPIXEL/googlepixel9proxl.avif',
  'Google Pixel 9': '/images/GOOGLEPIXEL/googlepixel9.avif',
  'Google Pixel 8a': '/images/GOOGLEPIXEL/googlepixel8a.avif',
  'Google Pixel 8 Pro': '/images/GOOGLEPIXEL/GooglePixel8Pro.avif',
  'Google Pixel 8': '/images/GOOGLEPIXEL/google-pixel-8.avif',
  'Google Pixel 7a': '/images/GOOGLEPIXEL/googlepixel7a.avif',
  'Google Pixel 7 Pro': '/images/GOOGLEPIXEL/GooglePixel7Pro.avif',
  'Google Pixel 7': '/images/GOOGLEPIXEL/googlepixel7.avif',
  'Google Pixel 6a': '/images/GOOGLEPIXEL/GooglePixel6a.avif',
  'Google Pixel 6 Pro': '/images/GOOGLEPIXEL/GooglePixel6Pro.avif',
  'Google Pixel 6': '/images/GOOGLEPIXEL/googlepixel6.avif',
  'Google Pixel 5a': '/images/GOOGLEPIXEL/googlepixel5a.avif',
  'Google Pixel 5': '/images/GOOGLEPIXEL/googlepixel5.avif',
  'Google Pixel 4a 5G': '/images/GOOGLEPIXEL/googlepixel4a5gnew.avif',
  'Google Pixel 4a': '/images/GOOGLEPIXEL/googlepixel4anew.avif',
  'Google Pixel 4 XL': '/images/GOOGLEPIXEL/GOOGLEPIXEL4XL.avif',
  'Google Pixel 4': '/images/GOOGLEPIXEL/googlepixel4.avif',
  'Google Pixel 3a XL': '/images/GOOGLEPIXEL/GOOGLEPIXEL3AXL.avif',
  'Google Pixel 3a': '/images/GOOGLEPIXEL/googlepixel3a.avif',
  'Google Pixel 3 XL': '/images/GOOGLEPIXEL/GOOGLEPIXEL3XL.avif',
  'Google Pixel 3': '/images/GOOGLEPIXEL/pixel3.avif',
  'Google Pixel 2 XL': '/images/GOOGLEPIXEL/GOOGLEPIXEL2XL.avif',
  'Google Pixel 2': '/images/GOOGLEPIXEL/GOOGLEPIXEL2.avif',
  
  // OnePlus phones
  'OnePlus 12': '/images/ONEPLUS/oneplus12new.avif',
  'OnePlus 11': '/images/ONEPLUS/ONEPLUS.avif',
  'OnePlus 10 Pro': '/images/ONEPLUS/ONEPLUS.avif',
  'OnePlus 10T': '/images/ONEPLUS/ONEPLUS.avif',
  'OnePlus 9 Pro': '/images/ONEPLUS/oneplus9.avif',
  'OnePlus 9': '/images/ONEPLUS/oneplus9.avif',
  'OnePlus 8T': '/images/ONEPLUS/oneplus8t.avif',
  'OnePlus 8 Pro': '/images/ONEPLUS/ONEPLUS8PRO.avif',
  'OnePlus 8': '/images/ONEPLUS/ONEPLUS8.avif',
  'OnePlus 7T Pro': '/images/ONEPLUS/ONEPLUS7TPRO.avif',
  'OnePlus 7T': '/images/ONEPLUS/ONEPLUS7T.avif',
  'OnePlus 7 Pro': '/images/ONEPLUS/ONEPLUS7PRO.avif',
  'OnePlus 7': '/images/ONEPLUS/ONEPLUS7.avif',
  'OnePlus 6T': '/images/ONEPLUS/ONEPLUS6T.avif',
  'OnePlus 6': '/images/ONEPLUS/ONEPLUS6.avif',
  'OnePlus 5T': '/images/ONEPLUS/ONEPLUS5T.avif',
  'OnePlus 5': '/images/ONEPLUS/ONEPLUS5.avif',
  'OnePlus 3T': '/images/ONEPLUS/ONEPLUS3T.avif',
  'OnePlus 3': '/images/ONEPLUS/ONEPLUS3.avif',
  'OnePlus Nord': '/images/ONEPLUS/oneplusnord.avif',
  'OnePlus Nord 2': '/images/ONEPLUS/oneplusnord.avif',
  'OnePlus Nord CE': '/images/ONEPLUS/oneplusnord.avif',
  
  // Huawei phones
  'Huawei P60 Pro': '/images/HUAWEI/HUAWEI/huaweip60pro.avif',
  'Huawei P50 Pro': '/images/HUAWEI/HUAWEI/huaweip50pro.avif',
  'Huawei P30 Pro': '/images/HUAWEI/HUAWEI/huaweip30pro.avif',
  'Huawei P30': '/images/HUAWEI/HUAWEI/huaweip30.avif',
  'Huawei P30 Lite': '/images/HUAWEI/HUAWEI/huaweip30lite.avif',
  'Huawei P20 Pro': '/images/HUAWEI/HUAWEI/huaweip20pro.avif',
  'Huawei P20': '/images/HUAWEI/HUAWEI/huaweip20.avif',
  'Huawei P20 Lite': '/images/HUAWEI/HUAWEI/huaweip20lite.avif',
  'Huawei Mate 20': '/images/HUAWEI/HUAWEI/huaweimate20.avif',
  'Honor 200 Pro': '/images/HUAWEI/HUAWEI/honor200pro.avif',
  'Honor 200 Lite': '/images/HUAWEI/HUAWEI/HONOR200LITE.avif',
  'Honor 90': '/images/HUAWEI/HUAWEI/honor90.avif',
  'Honor 90 Lite': '/images/HUAWEI/HUAWEI/honor90lite.avif',
  'Honor Magic 6 Lite': '/images/HUAWEI/HUAWEI/magic6lite.avif',
  'Honor Magic 5 Lite': '/images/HUAWEI/HUAWEI/magic5lite.avif',
  'Honor X9c': '/images/HUAWEI/HUAWEI/honorx9c.avif',
  'Honor X9': '/images/HUAWEI/HUAWEI/honorx9.avif',
  'Honor X8': '/images/HUAWEI/HUAWEI/honorx8.avif',
  'Honor X7b': '/images/HUAWEI/HUAWEI/HONORX7B.avif',
  'Honor X6b': '/images/HUAWEI/HUAWEI/HONORX6B.avif',
  'Honor X6a': '/images/HUAWEI/HUAWEI/HONORX6A.avif',
  
  // Nokia phones
  'Nokia G50': '/images/NOKIA/NOKIAG50.avif',
  'Nokia G22': '/images/NOKIA/NOKIAG22.avif',
  'Nokia G21': '/images/NOKIA/NOKIAG21.avif',
  'Nokia G10': '/images/NOKIA/NOKIAG10.avif',
  'Nokia X20': '/images/NOKIA/NOKIAX20.avif',
  'Nokia X7': '/images/NOKIA/NOKIAX7.avif',
  'Nokia X6': '/images/NOKIA/nokiax6.avif',
  'Nokia C32': '/images/NOKIA/NOKIAC32.avif',
  'Nokia C30': '/images/NOKIA/NOKIAC30.avif',
  'Nokia C22': '/images/NOKIA/NOKIAC22.avif',
  'Nokia C21 Plus': '/images/NOKIA/NOKIAC21PLUS.avif',
  'Nokia C12': '/images/NOKIA/NOKIAC12.avif',
  'Nokia 8.1': '/images/NOKIA/nokia8.1.avif',
  'Nokia 7.2': '/images/NOKIA/nokia7.2.avif',
  'Nokia 7.1': '/images/NOKIA/nokia7.1.avif',
  'Nokia 6.2': '/images/NOKIA/nokia6.2.avif',
  'Nokia 6.1': '/images/NOKIA/nokia6.1.avif',
  'Nokia 5.4': '/images/NOKIA/nokia5.4.avif',
  'Nokia 5.1 Plus': '/images/NOKIA/nokia5.1plus.avif',
  'Nokia 5.1': '/images/NOKIA/nokia5.1.avif',
  'Nokia 4.2': '/images/NOKIA/nokia4.2.avif',
  'Nokia 3.4': '/images/NOKIA/nokia3.4.avif',
  'Nokia 3.2': '/images/NOKIA/nokia3.2.avif',
  'Nokia 3.1 Plus': '/images/NOKIA/nokia3.1plus.avif',
  'Nokia 2.3': '/images/NOKIA/nokia2.3new.avif',
  'Nokia 2.2': '/images/NOKIA/nokia2.2.avif',
  
  // Motorola phones
  'Motorola Edge': '/images/MOTROLA/MOTROLAEDGE.avif',
  'Moto G Power 5G': '/images/MOTROLA/MOTOGPOWER5G.avif',
  'Moto G Power (2021)': '/images/MOTROLA/MOTOGPOWER2021.avif',
  'Moto G84': '/images/MOTROLA/MOTOG84.avif',
  'Moto G62': '/images/MOTROLA/MOTOG62.avif',
  'Moto G54': '/images/MOTROLA/MOTOG54.avif',
  'Moto G35': '/images/MOTROLA/motog35.avif',
  'Moto G34': '/images/MOTROLA/MOTOG34.avif',
  'Moto G24': '/images/MOTROLA/motog24.avif',
  'Moto G14': '/images/MOTROLA/MOTORLAG24.avif',
  'Moto G9 Power': '/images/MOTROLA/motog9power.jpeg',
  'Moto G9 Plus': '/images/MOTROLA/motog9plus.avif',
  'Moto G9 Play': '/images/MOTROLA/motog9play.avif',
  'Moto G9': '/images/MOTROLA/MOTOG9.avif',
  'Moto G8 Plus': '/images/MOTROLA/motog8plus.jpeg',
  'Moto G8 Play': '/images/MOTROLA/MOTOG8PLAY.avif',
  'Moto G8': '/images/MOTROLA/MOTOG8.avif',
  'Moto G7 Plus': '/images/MOTROLA/MOTOG7PLUS.avif',
  'Moto G7': '/images/MOTROLA/MOTOG7.avif',
  'Moto G 5G (2024)': '/images/MOTROLA/motog5g2024.jpeg',
  'Moto G 5G (2023)': '/images/MOTROLA/MOTOG5G2023.avif',
  'Moto G04': '/images/MOTROLA/motog04new.avif',
  'Moto E40': '/images/MOTROLA/MOTOE40.avif',
  'Moto E20': '/images/MOTROLA/MOTOE20.avif',
  'Moto E14': '/images/MOTROLA/MOTOE14.avif',
  'Moto E13': '/images/MOTROLA/MOTOE13.avif',
  'Moto E6': '/images/MOTROLA/MOTOE6.avif',
  
  // Oppo phones
  'Oppo A96': '/images/oppo/oppoa96.avif',
  'Oppo A94 4G': '/images/oppo/oppoa944g.avif',
  'Oppo A77 5G': '/images/oppo/oppoa775g.avif',
  'Oppo A77': '/images/oppo/oppoa77.avif',
  'Oppo A76': '/images/oppo/oppoa76.avif',
  'Oppo A74 5G': '/images/oppo/oppoa745g.avif',
  'Oppo A74 4G': '/images/oppo/oppoa744gorignal.avif',
  'Oppo A73 5G': '/images/oppo/oppoa735g.avif',
  'Oppo A72': '/images/oppo/oppoa72.avif',
  'Oppo A59': '/images/oppo/oppoa59.avif',
  'Oppo A53': '/images/oppo/oppoa53v2.avif',
  'Oppo AX7 Pro': '/images/oppo/OppoAX7Pro.avif',
  
  // Redmi phones
  'Redmi Note 13 5G': '/images/redmi/redmi/redmenote135g.avif',
  'Redmi Note 13 4G': '/images/redmi/redmi/redmenote134g.avif',
  'Redmi Note 12': '/images/redmi/redmi/redminote12.avif',
  'Redmi Note 11 Pro': '/images/redmi/redmi/redmmenote11pro.avif',
  'Redmi Note 11S': '/images/redmi/redmi/redminote11s.avif',
  'Redmi Note 11': '/images/redmi/redmi/redminote11.avif',
  'Redmi Note 10 Pro': '/images/redmi/redmi/redminote10pro4g.avif',
  'Redmi Note 10S': '/images/redmi/redmi/redmenote10s.avif',
  'Redmi Note 9': '/images/redmi/redmi/redminote9.avif',
  'Redmi Note 8': '/images/redmi/redmi/redminote8.avif',
  'Redmi Note 7': '/images/redmi/redmi/redminote7.avif'
};

const tabletImageMap = {
  // Apple iPads
  'IPad Pro 12.9 5th Gen (2021)': '/images/tablet/ipadpro12.95thgen.jpg',
  'IPad Pro 12.9 4th Gen (2020)': '/images/tablet/ipadpro12.94thgen.jpg',
  'IPad Pro 12.9 3rd Gen (2018)': '/images/tablet/ipadpro12.93rdgen.jpg',
  'IPad Pro 12.9 2nd Gen (2017)': '/images/tablet/ipadpro12.92ndgen.webp',
  'IPad Pro 12.9 1st Gen': '/images/tablet/ipad12.91stgen.jpg',
  'IPad Pro 11 3rd Gen (2021)': '/images/tablet/ipadpro113rdgen.jpg',
  'IPad Pro 11 2nd Gen (2020)': '/images/tablet/ipadpro112ndgen.webp',
  'IPad Pro 11 1st Gen (2018)': '/images/tablet/ipadpro11.jpg',
  'IPad Pro 10.5 (2017)': '/images/tablet/ipadpro10.5.jpg',
  'IPad Pro 9.7 (2016)': '/images/tablet/ipadpro9.7.jpg',
  'IPad 10th Gen (2022)': '/images/tablet/ipad10thgen.webp',
  'IPad 9th Gen (2021)': '/images/tablet/ipad9thgen.webp',
  'IPad 8th Gen (2020)': '/images/tablet/ipad8thgen.webp',
  'IPad 7th Gen (2019)': '/images/tablet/ipad7thgen.webp',
  'IPad 6th Gen (2018)': '/images/tablet/ipad6thgen.jpg',
  'IPad 5th Gen (2017)': '/images/tablet/ipad5thgen.webp',
  'IPad 4th Gen (A1460, A1458, A1459)': '/images/tablet/ipad4thgen.jpg',
  'IPad 3th Gen (A1430, A1416, A1403)': '/images/tablet/ipad3rdgen.jpeg',
  'IPad 2th Gen (A1397, A1396, A1395)': '/images/tablet/ipad2thgen.jpg',
  'IPad Air 5th Gen (2022)': '/images/tablet/ipadair5thgen.webp',
  'IPad Air 4th Gen (2020)': '/images/tablet/ipadair5thgen.webp',
  'IPad Air 3rd Gen (2019)': '/images/tablet/ipadair5thgen.webp',
  'IPad Air 2 (2014)': '/images/tablet/ipadair2.webp',
  'IPad Air (2013)': '/images/tablet/ipadair.png',
  'IPad Mini 6 (2021)': '/images/tablet/ipadmini6.webp',
  'IPad Mini 5 (2019)': '/images/tablet/ipadmini5.webp',
  'IPad Mini 4 (2015)': '/images/tablet/ipadmini4.webp',
  'IPad Mini 3 (2014)': '/images/tablet/ipadmini3.webp',
  'IPad Mini 2 (2013)': '/images/tablet/ipadmini2.jpg',
  'IPad Mini 1 (2012)': '/images/tablet/ipadmini1.jpg',
  
  // Samsung tablets
  'Samsung Galaxy Tab S9 Ultra': '/images/tablet/samsunggalaxytabs6.webp',
  'Samsung Galaxy Tab S9+': '/images/tablet/samsunggalaxytabs6.webp',
  'Samsung Galaxy Tab S9': '/images/tablet/samsunggalaxytabs6.webp',
  'Samsung Galaxy Tab S8 Ultra': '/images/tablet/samsunggalaxytabs6.webp',
  'Samsung Galaxy Tab S8+': '/images/tablet/samsunggalaxytabs6.webp',
  'Samsung Galaxy Tab S8': '/images/tablet/samsunggalaxytabs6.webp',
  'Samsung Galaxy Tab S7+': '/images/tablet/samsunggalaxytabs6.webp',
  'Samsung Galaxy Tab S7': '/images/tablet/samsunggalaxytabs6.webp',
  'Samsung Galaxy Tab S6': '/images/tablet/samsunggalaxytabs6.webp',
  'Samsung Galaxy Tab A8': '/images/tablet/samsunggalaxya8.jpg',
  'Samsung Galaxy Tab A7': '/images/tablet/samsunggalaxytaba7.webp',
  'Samsung Galaxy Tab A7 Lite': '/images/tablet/samsunggalaxytaba7lite.webp',
  'Samsung Galaxy Tab A 8.0': '/images/tablet/samsunggalaxya8.jpg',
  'Samsung Galaxy Tab A6': '/images/tablet/samsunggalaxytaba6.jpg'
};

const watchImageMap = {
  // Apple Watches
  'Apple Watch Series 10 46mm': '/images/iwatch_images/series10_46mm.avif',
  'Apple Watch Series 10 42mm': '/images/iwatch_images/series10_46mm.avif',
  'Apple Watch Series 9 45mm': '/images/watches/iwatchseries945mm.jpg',
  'Apple Watch Series 9 41mm': '/images/watches/iwatchseries941mm.jpg',
  'Apple Watch Series 8 45mm': '/images/watches/iwatchseries845mm.jpg',
  'Apple Watch Series 8 41mm': '/images/watches/iwatchseries841mm.jpg',
  'Apple Watch Series 7 45mm': '/images/watches/iwatchseries744mm.webp',
  'Apple Watch Series 7 41mm': '/images/watches/iwatchseries7.jpg',
  'Apple Watch Series 6 44mm': '/images/watches/iwatchseries644mm.png',
  'Apple Watch Series 6 40mm': '/images/watches/iwatch series6.jpg',
  'Apple Watch Series 5 44mm': '/images/watches/iwatchseries544mm.jpg',
  'Apple Watch Series 5 40mm': '/images/watches/iwatchseries540mm.jpg',
  'Apple Watch Series 4 44mm': '/images/watches/iwatchseries444mm.jpg',
  'Apple Watch Series 4 40mm': '/images/watches/iwatchseries444mm.jpg',
  'Apple Watch Series 3 42mm': '/images/watches/iwatchseries344mm.png',
  'Apple Watch Series 3 38mm': '/images/watches/iwatchseries344mm.png',
  'Apple Watch SE 44mm': '/images/watches/iwatchseriesse44mm.jpg',
  'Apple Watch SE 40mm': '/images/watches/iwatchseriesse.jpeg',
  'Apple Watch SE 2 44mm': '/images/watches/iwatchseriesse44mm.jpg',
  'Apple Watch SE 2 40mm': '/images/watches/iwatchseriesse.jpeg',
  'Apple Watch Ultra 49mm': '/images/watches/iwatchseriesultra202249mm.jpg',
  'Apple Watch Ultra 2 49mm': '/images/watches/iwatchseriesultra2202349mm.jpg'
};

const consoleImageMap = {
  // PlayStation
  'PlayStation 5': '/images/consoles/ps5.avif',
  'PlayStation 4 Pro': '/images/consoles/ps4.avif',
  'PlayStation 4 Slim': '/images/consoles/ps4.avif',
  'PlayStation 4': '/images/consoles/ps4.avif',
  
  // Xbox
  'Xbox Series X': '/images/consoles/xbox_series.avif',
  'Xbox Series S': '/images/consoles/xbox_series.avif',
  'Xbox One X': '/images/consoles/xbox_one.avif',
  'Xbox One S': '/images/consoles/xbox_one.avif',
  'Xbox One': '/images/consoles/xbox_one.avif',
  
  // Nintendo
  'Nintendo Switch OLED': '/images/consoles/nintendo_switch.avif',
  'Nintendo Switch': '/images/consoles/nintendo_switch.avif',
  'Nintendo Switch Lite': '/images/consoles/nintendo_switch.avif'
};

const updateAllDevices = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gadgets-xperts', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');

    // Update phones
    console.log('\n=== Updating Phones ===');
    for (const [model, image] of Object.entries(phoneImageMap)) {
      const result = await Phone.updateOne(
        { model: model },
        { $set: { image: image } }
      );
      if (result.modifiedCount > 0) {
        console.log(`Updated phone: ${model}`);
      }
    }

    // Update tablets
    console.log('\n=== Updating Tablets ===');
    for (const [model, image] of Object.entries(tabletImageMap)) {
      const result = await Tablet.updateOne(
        { model: model },
        { $set: { image: image } }
      );
      if (result.modifiedCount > 0) {
        console.log(`Updated tablet: ${model}`);
      }
    }

    // Update watches
    console.log('\n=== Updating Watches ===');
    for (const [model, image] of Object.entries(watchImageMap)) {
      const result = await Watch.updateOne(
        { model: model },
        { $set: { image: image } }
      );
      if (result.modifiedCount > 0) {
        console.log(`Updated watch: ${model}`);
      }
    }

    // Update consoles
    console.log('\n=== Updating Consoles ===');
    for (const [model, image] of Object.entries(consoleImageMap)) {
      const result = await Console.updateOne(
        { model: model },
        { $set: { image: image } }
      );
      if (result.modifiedCount > 0) {
        console.log(`Updated console: ${model}`);
      }
    }

    console.log('\nAll device images updated successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error updating device images:', error);
    process.exit(1);
  }
};

updateAllDevices();