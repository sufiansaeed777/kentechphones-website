// Migration script to convert existing "Screen Replacement" repairs to new format
// This adds a default screen type to all existing screen replacement repairs

require('dotenv').config();
const mongoose = require('mongoose');

// Import all device models
const Phone = require('../models/Phone');
const Tablet = require('../models/Tablet');
const Watch = require('../models/Watch');
const Console = require('../models/Console');

// MongoDB connection string
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DanielDB';

// Default screen type name (can be customized)
const DEFAULT_SCREEN_TYPE_NAME = 'Standard';

// DRY RUN mode - set to false to actually make changes
const DRY_RUN = process.argv.includes('--execute') ? false : true;

// Patterns to match screen replacement repairs (case-insensitive)
const SCREEN_PATTERNS = [
  /^screen replacement$/i,
  /^screen replacment$/i,  // Common typo
  /^lcd screen replacement$/i,
  /^oled screen replacement$/i,
  /^screen repair$/i,
  /^display replacement$/i,
  /^digitizer$/i,
  /^screen$/i
];

function isScreenReplacement(repairName) {
  // Already converted if it has " - " suffix
  if (repairName.includes(' - ')) {
    return false;
  }

  // Check against patterns
  return SCREEN_PATTERNS.some(pattern => pattern.test(repairName));
}

async function migrateScreenReplacements() {
  try {
    console.log('\n========================================');
    if (DRY_RUN) {
      console.log('🔍 DRY RUN MODE - No changes will be made');
      console.log('To execute changes, run: node scripts/migrateScreenReplacements.js --execute');
    } else {
      console.log('⚠️  EXECUTION MODE - Changes will be saved to database');
    }
    console.log('========================================\n');

    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGO_URI);
    console.log('✓ Connected successfully!\n');

    const models = [
      { name: 'Phone', model: Phone },
      { name: 'Tablet', model: Tablet },
      { name: 'Watch', model: Watch },
      { name: 'Console', model: Console }
    ];

    let totalDevicesProcessed = 0;
    let totalRepairsConverted = 0;
    const changes = [];

    for (const { name, model } of models) {
      console.log(`\n--- Scanning ${name}s ---`);

      // Get ALL devices to check their repairs
      const devices = await model.find({});
      console.log(`Found ${devices.length} ${name.toLowerCase()}(s) in database`);

      let deviceTypeCount = 0;

      for (const device of devices) {
        let deviceModified = false;
        const deviceChanges = [];

        // Check all repairs in this device
        for (let i = 0; i < device.repairs.length; i++) {
          const repair = device.repairs[i];

          if (isScreenReplacement(repair.repair)) {
            const oldName = repair.repair;
            const newName = `Screen Replacement - ${DEFAULT_SCREEN_TYPE_NAME}`;

            console.log(`  ✓ ${device.brand} ${device.model}:`);
            console.log(`    OLD: "${oldName}" (£${repair.price})`);
            console.log(`    NEW: "${newName}" (£${repair.price})`);

            deviceChanges.push({
              device: `${device.brand} ${device.model}`,
              oldName,
              newName,
              price: repair.price
            });

            if (!DRY_RUN) {
              device.repairs[i].repair = newName;
              deviceModified = true;
            }

            totalRepairsConverted++;
          }
        }

        if (deviceModified) {
          await device.save();
          totalDevicesProcessed++;
          deviceTypeCount++;
        }

        if (deviceChanges.length > 0) {
          changes.push(...deviceChanges);
        }
      }

      console.log(`Processed ${deviceTypeCount} ${name.toLowerCase()}(s) in this category`);
    }

    console.log('\n========================================');
    console.log('=== Migration Summary ===');
    console.log('========================================');
    console.log(`Total devices with screen repairs: ${totalDevicesProcessed}`);
    console.log(`Total repairs to be converted: ${totalRepairsConverted}`);

    if (DRY_RUN) {
      console.log('\n⚠️  DRY RUN - NO CHANGES WERE SAVED');
      console.log('\nTo apply these changes, run:');
      console.log('node scripts/migrateScreenReplacements.js --execute');
    } else {
      console.log('\n✓ Changes have been saved to database!');
      console.log(`\nAll screen replacement repairs renamed to:`);
      console.log(`"Screen Replacement - ${DEFAULT_SCREEN_TYPE_NAME}"`);
      console.log('\nAdmins can now add additional screen types through the admin panel.');
    }

    // Show first 10 changes as examples
    if (changes.length > 0) {
      console.log('\n--- Example Changes ---');
      changes.slice(0, 10).forEach((change, idx) => {
        console.log(`${idx + 1}. ${change.device}: "${change.oldName}" → "${change.newName}"`);
      });
      if (changes.length > 10) {
        console.log(`... and ${changes.length - 10} more`);
      }
    }

  } catch (error) {
    console.error('\n❌ Migration failed:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('\n✓ Database connection closed.');
    process.exit(0);
  }
}

// Run the migration
migrateScreenReplacements();
