// scripts/updatePhoneImages.js
const mongoose = require('mongoose');
const Phone = require('../models/Phone');
require('dotenv').config();

// Image mapping for phones
const phoneImageMap = {
    // Apple iPhones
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
    'iPhone 14 plus': '/images/I-Phones/I-Phones/iphone-14.avif',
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
    'iPhone X': '/images/I-Phones/I-Phones/iphone-x.avif',
    'iPhone XS Max': '/images/I-Phones/I-Phones/iphonexsmax.jpeg',
    'iPhone XS': '/images/I-Phones/I-Phones/IPHONEXS.avif',
    'iPhone XR': '/images/I-Phones/I-Phones/iphone-xr.avif',
    'iPhone 8 Plus': '/images/I-Phones/I-Phones/iphone8plus.jpeg',
    'iPhone 8': '/images/I-Phones/I-Phones/iphone8.avif',
    'iPhone 7': '/images/I-Phones/I-Phones/iphone-7.avif',
    'iPhone 7 plus': '/images/I-Phones/I-Phones/iphone-7-plus.avif',
    'iPhone 6s plus': '/images/I-Phones/I-Phones/iphone-6s-plus.avif',
    'iPhone 6 plus': '/images/I-Phones/I-Phones/iphone-6s-plus.avif',
    'iPhone 6s': '/images/I-Phones/I-Phones/iphone-6.avif',
    'iPhone 6': '/images/I-Phones/I-Phones/iphone-6.avif',
    'iPhone 5c': '/images/I-Phones/I-Phones/iphone-5c.avif',

    // Samsung Phones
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
    'Galaxy S21 FE': '/images/samsung/galaxys21fe.avif',
    'Galaxy S21 Plus': '/images/samsung/samsungs21plusnew.avif',
    'Galaxy S21': '/images/samsung/samsungs21.avif',
    'Galaxy S20 Ultra': '/images/samsung/galaxys20ultra.avif',
    'Galaxy S20 Plus': '/images/samsung/samsungs20plus.avif',
    'Galaxy S20 FE': '/images/samsung/galaxys20fe.avif',
    'Galaxy S20': '/images/samsung/samsungs20plus.avif',
    'Galaxy S10 5G': '/images/samsung/galaxys10.avif',
    'Galaxy S10 Plus': '/images/samsung/galaxys10plus.avif',
    'Galaxy S10': '/images/samsung/galaxys10.avif',
    'Galaxy S10e': '/images/samsung/galaxys10e.avif',
    'Galaxy S10 Lite': '/images/samsung/s10lite.jpeg',
    'Galaxy S9 Plus': '/images/samsung/samsungs9plus.avif',
    'Galaxy S9': '/images/samsung/galaxys9.avif',
    'Galaxy S8 Plus': '/images/samsung/galaxys8plus.avif',
    'Galaxy S8': '/images/samsung/galaxys8.avif',
    'Galaxy S7 Edge': '/images/samsung/galaxys7edge.avif',
    'Galaxy S7': '/images/samsung/galaxys7.avif',
    'Galaxy S6': '/images/samsung/galaxys6.avif',

    // Samsung Note Series
    'Galaxy Note 20 Ultra': '/images/samsung/galaxynote20ultra.jpg',
    'Galaxy Note 20': '/images/samsung/galaxynote20.jpg',
    'Galaxy Note 10 Plus 5G': '/images/samsung/samsunggalaxynote10.avif',
    'Galaxy Note 10': '/images/samsung/samsunggalaxynote10.avif',
    'Galaxy Note 10 Lite': '/images/samsung/GALAXYNOTE10LITE.avif',
    'Galaxy Note 9': '/images/samsung/galaxynote9.avif',
    'Galaxy Note 8': '/images/samsung/GALAXYNOTE8.avif',

    // Samsung Z Series
    'Samsung Z Flip 6': '/images/samsung/zflip6.jpg',
    'Samsung Z Flip 5': '/images/samsung/zflip5.jpg',
    'Samsung Z Flip 4': '/images/samsung/zflip4.webp',
    'Samsung Z Flip 3': '/images/samsung/zflip3.jpg',
    'Samsung Z Flip 2': '/images/samsung/zflip2.avif',
    'Samsung Z Fold 6': '/images/samsung/zfold6.jpg',
    'Samsung Z Fold 5': '/images/samsung/zfold5.jpg',
    'Samsung Z Fold 4': '/images/samsung/zfold4.webp',
    'Samsung Z Fold 3': '/images/samsung/zfold3.jpg',
    'Samsung Z Fold 2': '/images/samsung/zfold2.avif',

    // Samsung A Series
    'Samsung A73': '/images/samsung/samsunga73.avif',
    'Samsung A72': '/images/samsung/Samsung_Galaxy_A72_.avif',
    'Samsung A71': '/images/samsung/Samsung_Galaxy_A71_.avif',
    'Samsung A70': '/images/samsung/a70.webp',
    'Samsung A55': '/images/samsung/a55.jpeg',
    'Samsung A54': '/images/samsung/a54.jpg',
    'Samsung A53': '/images/samsung/a53.webp',
    'Samsung A52s 5g': '/images/samsung/a52s_5g.jpeg',
    'Samsung A52': '/images/samsung/a52_4g.avif',
    'Samsung A51': '/images/samsung/a51.jpg',
    'Samsung A50': '/images/samsung/a50.jpeg',
    'Samsung A42 5g': '/images/samsung/a42_5g.jpeg',
    'Samsung A41': '/images/samsung/a41.jpg',
    'Samsung A40': '/images/samsung/a40.jpg',
    'Samsung A35': '/images/samsung/a35.jpeg',
    'Samsung A34 5g': '/images/samsung/a34_5g.jpeg',
    'Samsung A33': '/images/samsung/a33.webp',
    'Samsung A32': '/images/samsung/a32_4g.jpeg',
    'Samsung A31': '/images/samsung/a31.jpeg',
    'Samsung A30': '/images/samsung/a30.png',
    'Samsung A25': '/images/samsung/a25.webp',
    'Samsung A24': '/images/samsung/a24.webp',
    'Samsung A23': '/images/samsung/a23.jpg',
    'Samsung A22 5g': '/images/samsung/a22_5g.jpeg',
    'Samsung A22 4g': '/images/samsung/a22_4g.jpeg',
    'Samsung A21s': '/images/samsung/a21s.jpeg',
    'Samsung A20s': '/images/samsung/SAMSUNGA20S.avif',
    'Samsung A20e': '/images/samsung/SAMSUNGA20E.avif',
    'Samsung A20': '/images/samsung/SAMSUNGA20.avif',
    'Samsung A15 5g': '/images/samsung/SAMSUNGA155G.avif',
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
    'Samsung A2 core': '/images/samsung/SAMSUNGA2CORE.avif',

    // Samsung J Series
    'Samsung Galaxy J6': '/images/samsung/samsungj6.avif',
    'Samsung Galaxy J5 2017': '/images/samsung/galaxyj52017.avif',
    'Samsung Galaxy J5': '/images/samsung/galaxyj5.jpg',
    'Samsung Galaxy J4': '/images/samsung/j4.jpeg',
    'Samsung Galaxy J3 2017': '/images/samsung/SAMSUNGA32017.avif',
    'Samsung Galaxy J3': '/images/samsung/SAMSUNGJ3.avif',

    // Google Pixel
    'Pixel 9 pro xl': '/images/GOOGLEPIXEL/googlepixel9proxl.avif',
    'Pixel 9 pro': '/images/GOOGLEPIXEL/googlepixel9proxl.avif',
    'Pixel 9': '/images/GOOGLEPIXEL/googlepixel9.avif',
    'Pixel 8a': '/images/GOOGLEPIXEL/googlepixel8a.avif',
    'Pixel 8 pro': '/images/GOOGLEPIXEL/GooglePixel8Pro.avif',
    'Pixel 8': '/images/GOOGLEPIXEL/google-pixel-8.avif',
    'Pixel 7 Pro': '/images/GOOGLEPIXEL/GooglePixel7Pro.avif',
    'Pixel 7': '/images/GOOGLEPIXEL/googlepixel7.avif',
    'Pixel 7a': '/images/GOOGLEPIXEL/googlepixel7a.avif',
    'Pixel 6 pro': '/images/GOOGLEPIXEL/GooglePixel6Pro.avif',
    'Pixel 6a': '/images/GOOGLEPIXEL/GooglePixel6a.avif',
    'Pixel 6': '/images/GOOGLEPIXEL/googlepixel6.avif',
    'Pixel 5a': '/images/GOOGLEPIXEL/googlepixel5a.avif',
    'Pixel 5': '/images/GOOGLEPIXEL/googlepixel5.avif',
    'Pixel 4a 5g': '/images/GOOGLEPIXEL/googlepixel4a5gnew.avif',
    'Pixel 4a': '/images/GOOGLEPIXEL/googlepixel4A.avif',
    'Pixel 4 xl': '/images/GOOGLEPIXEL/pixel4xl.avif',
    'Pixel 4': '/images/GOOGLEPIXEL/pixel4.avif',
    'Pixel 3a xl': '/images/GOOGLEPIXEL/GOOGLEPIXEL3AXL.avif',
    'Pixel 3a': '/images/GOOGLEPIXEL/googlepixel3a.avif',
    'Pixel 3 xl': '/images/GOOGLEPIXEL/GOOGLEPIXEL3XL.avif',
    'Pixel 3': '/images/GOOGLEPIXEL/pixel3.avif',
    'Pixel 2 xl': '/images/GOOGLEPIXEL/GOOGLEPIXEL2XL.avif',
    'Pixel 2': '/images/GOOGLEPIXEL/GOOGLEPIXEL2.avif',

    // OnePlus
    'Oneplus 12': '/images/ONEPLUS/oneplus12new.avif',
    'Oneplus 9': '/images/ONEPLUS/oneplus9.avif',
    'Oneplus Nord 5g': '/images/ONEPLUS/ONEPLUSNORD5G.avif',
    'Oneplus Nord n10 5g': '/images/ONEPLUS/n105g.avif',
    'Oneplus Nord': '/images/ONEPLUS/oneplusnord.avif',
    'Oneplus 8t': '/images/ONEPLUS/oneplus8t.avif',
    'Oneplus 8 pro': '/images/ONEPLUS/ONEPLUS8PRO.avif',
    'Oneplus 8': '/images/ONEPLUS/ONEPLUS8.avif',
    'Oneplus 7t pro 5g': '/images/ONEPLUS/ONEPLUS7TPRO5G.avif',
    'Oneplus 7t': '/images/ONEPLUS/ONEPLUS7T.avif',
    'Oneplus 7 pro': '/images/ONEPLUS/ONEPLUS7PRO.avif',
    'Oneplus 7': '/images/ONEPLUS/ONEPLUS7.avif',
    'Oneplus 6t Mclaren': '/images/ONEPLUS/oneplus6tmclaren.webp',
    'Oneplus 6t': '/images/ONEPLUS/ONEPLUS6T.avif',
    'Oneplus 6': '/images/ONEPLUS/ONEPLUS6.avif',
    'Oneplus 5t': '/images/ONEPLUS/ONEPLUS5T.avif',
    'Oneplus 5': '/images/ONEPLUS/oneplus5.jpeg',
    'Oneplus 3t': '/images/ONEPLUS/oneplus3t.webp',
    'Oneplus 3': '/images/ONEPLUS/oneplus3.webp',
    'Oneplus One': '/images/ONEPLUS/oneplus1.webp',

    // Huawei
    'Honor 200 Pro': '/images/HUAWEI/HUAWEI/hono200pro.avif',
    'Honor 200 Smart': '/images/HUAWEI/HUAWEI/HONOR200SMART.avif',
    'Honor 200 Lite': '/images/HUAWEI/HUAWEI/HONOR200LITE.avif',
    'Honor 90': '/images/HUAWEI/HUAWEI/honor90.avif',
    'Honor 90 Lite': '/images/HUAWEI/HUAWEI/honor90lite.avif',
    'Magic 6 Lite': '/images/HUAWEI/HUAWEI/magic6lite.avif',
    'P60 Pro': '/images/HUAWEI/HUAWEI/huaweip60pro.avif',
    'Honor X6B': '/images/HUAWEI/HUAWEI/HONORX6B.avif',
    'Magic 5 Lite': '/images/HUAWEI/HUAWEI/magic-5-lite.avif',
    'Y61': '/images/HUAWEI/HUAWEI/huaweiy61.avif',
    'Y60': '/images/HUAWEI/HUAWEI/HUAWEIY60.avif',
    'Honor X6A': '/images/HUAWEI/HUAWEI/HONORX6A.avif',

    // Add more mappings as needed...
};

async function updatePhoneImages() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/phonerepair');
        console.log('Connected to MongoDB');

        let updatedCount = 0;
        let notFoundCount = 0;

        // Get all phones
        const phones = await Phone.find({});
        console.log(`Found ${phones.length} phones in database`);

        for (const phone of phones) {
            const imageKey = phone.model;
            
            if (phoneImageMap[imageKey]) {
                phone.image = phoneImageMap[imageKey];
                await phone.save();
                updatedCount++;
                console.log(`✓ Updated image for: ${phone.brand} ${phone.model}`);
            } else {
                notFoundCount++;
                console.log(`✗ No image mapping found for: ${phone.brand} ${phone.model}`);
            }
        }

        console.log('\n=== Summary ===');
        console.log(`Total phones: ${phones.length}`);
        console.log(`Updated: ${updatedCount}`);
        console.log(`No mapping found: ${notFoundCount}`);

        // Disconnect from MongoDB
        await mongoose.disconnect();
        console.log('\nDisconnected from MongoDB');
    } catch (error) {
        console.error('Error updating phone images:', error);
        process.exit(1);
    }
}

// Run the update
updatePhoneImages();