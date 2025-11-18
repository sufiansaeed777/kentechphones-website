// compareDevices.js - Compare local data files vs live database
require('dotenv').config();
const mongoose = require('mongoose');
const fetch = require('node-fetch');
const Phone = require('../models/Phone');
const Tablet = require('../models/Tablet');
const Watch = require('../models/Watch');
const Console = require('../models/Console');

// Import local data
const phoneData = require('../data/phoneData');
const tabData = require('../data/tabData');
const watchData = require('../data/watchData');
const consoleData = require('../data/consoleData');

async function compareLiveApi() {
  const liveUrl = 'https://danielrepairs.co.uk/api';
  
  console.log('=== FETCHING FROM LIVE WEBSITE API ===\n');
  
  const deviceTypes = ['phones', 'tablets', 'watches', 'consoles'];
  const liveData = {};
  
  for (const type of deviceTypes) {
    try {
      const response = await fetch(`${liveUrl}/${type}`);
      const devices = await response.json();
      liveData[type] = devices;
      console.log(`Fetched ${devices.length} ${type} from live site`);
    } catch (error) {
      console.log(`Error fetching ${type}: ${error.message}`);
      liveData[type] = [];
    }
  }
  
  return liveData;
}

async function compareWithLocalData(liveData) {
  console.log('\n=== COMPARING LOCAL DATA WITH LIVE SITE ===\n');
  
  // Compare phones
  console.log('--- PHONES ---');
  const livePhones = liveData.phones || [];
  const livePhoneMap = new Map();
  livePhones.forEach(p => livePhoneMap.set(`${p.brand}-${p.model}`, true));
  
  const missingPhones = phoneData.filter(phone => 
    !livePhoneMap.has(`${phone.brand}-${phone.model}`)
  );
  
  const phoneBrands = {};
  missingPhones.forEach(phone => {
    phoneBrands[phone.brand] = (phoneBrands[phone.brand] || 0) + 1;
  });
  
  console.log(`Local phones: ${phoneData.length}`);
  console.log(`Live phones: ${livePhones.length}`);
  console.log(`Missing phones: ${missingPhones.length}`);
  console.log('Missing by brand:', phoneBrands);
  
  // Compare tablets
  console.log('\n--- TABLETS ---');
  const liveTablets = liveData.tablets || [];
  const liveTabletMap = new Map();
  liveTablets.forEach(t => liveTabletMap.set(`${t.brand}-${t.model}`, true));
  
  const missingTablets = tabData.filter(tablet => 
    !liveTabletMap.has(`${tablet.brand}-${tablet.model}`)
  );
  
  const tabletBrands = {};
  missingTablets.forEach(tablet => {
    tabletBrands[tablet.brand] = (tabletBrands[tablet.brand] || 0) + 1;
  });
  
  console.log(`Local tablets: ${tabData.length}`);
  console.log(`Live tablets: ${liveTablets.length}`);
  console.log(`Missing tablets: ${missingTablets.length}`);
  console.log('Missing by brand:', tabletBrands);
  
  // Compare watches
  console.log('\n--- WATCHES ---');
  const liveWatches = liveData.watches || [];
  const liveWatchMap = new Map();
  liveWatches.forEach(w => liveWatchMap.set(`${w.brand}-${w.model}`, true));
  
  const missingWatches = watchData.filter(watch => 
    !liveWatchMap.has(`${watch.brand}-${watch.model}`)
  );
  
  const watchBrands = {};
  missingWatches.forEach(watch => {
    watchBrands[watch.brand] = (watchBrands[watch.brand] || 0) + 1;
  });
  
  console.log(`Local watches: ${watchData.length}`);
  console.log(`Live watches: ${liveWatches.length}`);
  console.log(`Missing watches: ${missingWatches.length}`);
  console.log('Missing by brand:', watchBrands);
  
  // Compare consoles
  console.log('\n--- CONSOLES ---');
  const liveConsoles = liveData.consoles || [];
  const liveConsoleMap = new Map();
  liveConsoles.forEach(c => liveConsoleMap.set(`${c.brand}-${c.model}`, true));
  
  const missingConsoles = consoleData.filter(console => 
    !liveConsoleMap.has(`${console.brand}-${console.model}`)
  );
  
  const consoleBrands = {};
  missingConsoles.forEach(console => {
    consoleBrands[console.brand] = (consoleBrands[console.brand] || 0) + 1;
  });
  
  console.log(`Local consoles: ${consoleData.length}`);
  console.log(`Live consoles: ${liveConsoles.length}`);
  console.log(`Missing consoles: ${missingConsoles.length}`);
  console.log('Missing by brand:', consoleBrands);
  
  // Show missing models
  if (missingPhones.length > 0) {
    console.log('\n--- MISSING PHONE MODELS ---');
    missingPhones.forEach(p => console.log(`  - ${p.brand} ${p.model}`));
  }
  
  if (missingTablets.length > 0) {
    console.log('\n--- MISSING TABLET MODELS ---');
    missingTablets.forEach(t => console.log(`  - ${t.brand} ${t.model}`));
  }
  
  if (missingWatches.length > 0) {
    console.log('\n--- MISSING WATCH MODELS ---');
    missingWatches.forEach(w => console.log(`  - ${w.brand} ${w.model}`));
  }
  
  if (missingConsoles.length > 0) {
    console.log('\n--- MISSING CONSOLE MODELS ---');
    missingConsoles.forEach(c => console.log(`  - ${c.brand} ${c.model}`));
  }
  
  // Check devices on live but not in local
  console.log('\n=== DEVICES ON LIVE BUT NOT IN LOCAL ===');
  
  // Extra phones on live
  const localPhoneMap = new Map();
  phoneData.forEach(p => localPhoneMap.set(`${p.brand}-${p.model}`, true));
  const extraPhones = livePhones.filter(phone => 
    !localPhoneMap.has(`${phone.brand}-${phone.model}`)
  );
  
  if (extraPhones.length > 0) {
    console.log(`\n${extraPhones.length} phones on live but not in local data:`);
    const extraPhoneBrands = {};
    extraPhones.forEach(phone => {
      extraPhoneBrands[phone.brand] = (extraPhoneBrands[phone.brand] || 0) + 1;
      console.log(`  - ${phone.brand} ${phone.model}`);
    });
    console.log('Extra phones by brand:', extraPhoneBrands);
  }
  
  // Summary
  console.log('\n=== SUMMARY ===');
  console.log(`Total missing devices: ${missingPhones.length + missingTablets.length + missingWatches.length + missingConsoles.length}`);
  console.log(`- Missing phones: ${missingPhones.length}`);
  console.log(`- Missing tablets: ${missingTablets.length}`);
  console.log(`- Missing watches: ${missingWatches.length}`);
  console.log(`- Missing consoles: ${missingConsoles.length}`);
  console.log(`\nExtra devices on live:`);
  console.log(`- Extra phones on live: ${extraPhones.length}`);
  
  // Commands to run on remote
  if (missingPhones.length + missingTablets.length + missingWatches.length + missingConsoles.length > 0) {
    console.log('\n=== COMMANDS TO RUN ON REMOTE SERVER ===');
    console.log('SSH into server: ssh -i C:\\Users\\Administrator\\.ssh\\id_rsa daniel@138.68.184.53');
    console.log('cd /home/daniel/mern-website/backend');
    console.log('\nThen run these seed scripts:');
    
    if (missingPhones.length > 0) {
      const brands = Object.keys(phoneBrands);
      if (brands.includes('Samsung')) console.log('node data/seedSamsungPhones.js');
      if (brands.includes('Samsung') && phoneBrands['Samsung'] > 50) console.log('node data/seedSamsungASeriesPhones.js');
      if (brands.includes('Google Pixel')) console.log('node data/seedGooglePixelPhones.js');
      if (brands.includes('OnePlus')) console.log('node data/seedOnePlusPhones.js');
      if (brands.includes('Huawei')) console.log('node data/seedHuaweiPhones.js');
      if (brands.includes('Oppo')) console.log('node data/seedOppoPhones.js');
      if (brands.includes('Motorola')) console.log('node data/seedMotorolaPhones.js');
      if (brands.includes('Nokia')) console.log('node data/seedNokiaPhones.js');
      if (brands.includes('Redmi')) console.log('node data/seedXiaomiRedmiPhones.js');
      if (brands.includes('Apple')) console.log('node data/seedPhones.js');
    }
    
    if (missingTablets.length > 0) console.log('node data/seedTablets.js');
    if (missingWatches.length > 0) console.log('node data/seedWatches.js');
    if (missingConsoles.length > 0) console.log('node data/seedConsoles.js');
    
    console.log('\nOr run all at once:');
    console.log('bash data/deployAndSeedAll.sh');
  }
}

async function main() {
  try {
    const liveData = await compareLiveApi();
    await compareWithLocalData(liveData);
  } catch (error) {
    console.error('Error:', error);
  }
}

main();