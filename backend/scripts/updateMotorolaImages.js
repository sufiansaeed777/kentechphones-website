require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Phone = require('../models/Phone');

// Motorola images from frontend/src/pages/PhoneModels.js
const motorolaImages = {
    // 2024
    'Motorola G 5g (2024)': '/images/MOTROLA/motog5g2024.webp',
    'Motorola G34': '/images/MOTROLA/MOTOG34.avif',
    'Motorola G04': '/images/MOTROLA/motog04new.avif',
    'Motorola E14': '/images/MOTROLA/MOTOE14.avif',
    
    // 2023
    'Motorola G62': '/images/MOTROLA/MOTOG62.avif',
    'Motorola G84': '/images/MOTROLA/MOTOG84.avif',
    'Motorola G54': '/images/MOTROLA/MOTOG54.avif',
    'Motorola G35': '/images/MOTROLA/motog35.webp',
    'Motorola E13': '/images/MOTROLA/MOTOE13.avif',
    'Motorola E40': '/images/MOTROLA/MOTOE40.avif',
    
    // Additional models from hardcoded data
    'Motorola Edge 50 Ultra': '/images/MOTROLA/MOTOEDGE50ULTRA.avif',
    'Motorola Edge 50 Pro': '/images/MOTROLA/MOTOEDGE50PRO.avif',
    'Motorola Edge 50': '/images/MOTROLA/motoedge50.webp',
    'Motorola Edge 50 Neo': '/images/MOTROLA/MOTOEDGE50NEO.avif',
    'Motorola Edge 50 Fusion': '/images/MOTROLA/MOTOEDGE50FUSION.avif',
    'Motorola Edge 40': '/images/MOTROLA/MOTOEDGE40.avif',
    'Motorola Edge 40 Neo': '/images/MOTROLA/MOTOEDGE40NEO.avif',
    'Motorola Edge 30': '/images/MOTROLA/MOTOEDGE30.avif',
    'Motorola Edge 30 Fusion': '/images/MOTROLA/MOTOEDGE30FUSION.avif',
    'Motorola Edge 30 Neo': '/images/MOTROLA/MOTOEDGE30NEO.avif',
    'Motorola Edge 30 Ultra': '/images/MOTROLA/MOTOEDGE30ULTRA.avif',
    'Motorola Edge 30 Pro': '/images/MOTROLA/MOTOEDGE30PRO.avif',
    'Motorola Edge 20': '/images/MOTROLA/motoedge20.avif',
    
    // Razr series
    'Motorola Razr 50 Ultra': '/images/MOTROLA/motorazr50ultra.avif',
    'Motorola Razr 50': '/images/MOTROLA/motorazr50.avif',
    'Motorola Razr 40 Ultra': '/images/MOTROLA/MOTORAZR40ULTRA.avif',
    'Motorola Razr 40': '/images/MOTROLA/MOTORAZR40.avif',
    
    // G series
    'Motorola G85': '/images/MOTROLA/motog85.webp',
    'Motorola G75': '/images/MOTROLA/motog75.webp',
    'Motorola G73': '/images/MOTROLA/MOTOG73.avif',
    'Motorola G72': '/images/MOTROLA/motog72.avif',
    'Motorola G71': '/images/MOTROLA/motog71.avif',
    'Motorola G53': '/images/MOTROLA/motog53.avif',
    'Motorola G52': '/images/MOTROLA/motog52.avif',
    'Motorola G51': '/images/MOTROLA/motog51.avif',
    'Motorola G42': '/images/MOTROLA/motog42.avif',
    'Motorola G41': '/images/MOTROLA/motog41.avif',
    'Motorola G32': '/images/MOTROLA/motog32.avif',
    'Motorola G31': '/images/MOTROLA/motog31.avif',
    'Motorola G23': '/images/MOTROLA/MOTOG23.avif',
    'Motorola G22': '/images/MOTROLA/motog22.avif',
    'Motorola G14': '/images/MOTROLA/MOTOG14.avif',
    'Motorola G13': '/images/MOTROLA/MOTOG13.avif',
    
    // E series
    'Motorola E32': '/images/MOTROLA/motoe32.avif',
    'Motorola E22': '/images/MOTROLA/motoe22.avif',
    'Motorola E20': '/images/MOTROLA/motoe20.avif'
};

async function updateMotorolaImages() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/daniel-repairs');
        console.log('Connected to MongoDB');
        
        // Get all Motorola phones
        const motorolaPhones = await Phone.find({ brand: 'Motorola' });
        console.log(`Found ${motorolaPhones.length} Motorola phones in database`);
        
        let updatedCount = 0;
        let notFoundCount = 0;
        const notFoundModels = [];
        
        // Update each phone with its image
        for (const phone of motorolaPhones) {
            const image = motorolaImages[phone.model];
            
            if (image) {
                phone.image = image;
                await phone.save();
                updatedCount++;
                console.log(`✓ Updated ${phone.model} with image: ${image}`);
            } else {
                notFoundCount++;
                notFoundModels.push(phone.model);
                console.log(`✗ No image found for: ${phone.model}`);
            }
        }
        
        console.log('\n=== Summary ===');
        console.log(`Total Motorola phones: ${motorolaPhones.length}`);
        console.log(`Updated with images: ${updatedCount}`);
        console.log(`No image mapping found: ${notFoundCount}`);
        
        if (notFoundModels.length > 0) {
            console.log('\nModels without image mappings:');
            notFoundModels.forEach(model => console.log(`  - ${model}`));
        }
        
        console.log('\n=== Available image mappings not used ===');
        const usedModels = motorolaPhones.map(p => p.model);
        const unusedImages = Object.keys(motorolaImages).filter(model => !usedModels.includes(model));
        if (unusedImages.length > 0) {
            console.log('Images available for models not in database:');
            unusedImages.forEach(model => console.log(`  - ${model} => ${motorolaImages[model]}`));
        }
        
    } catch (error) {
        console.error('Error updating images:', error);
    } finally {
        await mongoose.disconnect();
        console.log('\nDisconnected from MongoDB');
    }
}

// Run the update
updateMotorolaImages();