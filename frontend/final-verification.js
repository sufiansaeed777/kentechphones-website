// Final comprehensive verification script
const fs = require('fs');
const path = require('path');

const srcPath = path.join(__dirname, 'src');
const results = {
  oldBranding: [],
  blackText: [],
  correctBranding: 0,
  correctTheme: 0,
  filesScanned: 0,
  navbarCheck: { hasLogo: false, hasSiteName: false, hasTagline: false },
  settingsCheck: { siteName: '', bankDetails: false }
};

// Check SettingsContext for correct values
try {
  const settingsPath = path.join(srcPath, 'context/SettingsContext.js');
  const settingsContent = fs.readFileSync(settingsPath, 'utf8');

  if (settingsContent.includes("siteName: 'Kentech Phones'")) {
    results.settingsCheck.siteName = 'Kentech Phones';
  }
  if (settingsContent.includes('bankDetails')) {
    results.settingsCheck.bankDetails = true;
  }
} catch (e) {
  console.error('Could not read SettingsContext.js');
}

// Check Navbar for correct setup
try {
  const navbarPath = path.join(srcPath, 'components/Navbar.js');
  const navbarContent = fs.readFileSync(navbarPath, 'utf8');

  if (navbarContent.includes('settings.logo')) {
    results.navbarCheck.hasLogo = true;
  }
  if (navbarContent.includes('settings.siteName')) {
    results.navbarCheck.hasSiteName = true;
  }
  if (navbarContent.includes('settings.tagline')) {
    results.navbarCheck.hasTagline = true;
  }
} catch (e) {
  console.error('Could not read Navbar.js');
}

const oldPatterns = {
  branding: [/Daniel Repairs/gi, /Gadgets Xperts/gi, /daniel(?!DB)/gi, /danielrepairs/gi],
  blackText: [/color:\s*#000(?!0)/gi, /color:\s*#000000/gi, /color:\s*black(?!berry)/gi]
};

const goodPatterns = {
  branding: /Kentech Phones/g,
  theme: [/#007BFF/gi, /#FFC107/gi, /#6c757d/gi, /#333333/gi]
};

function scanFile(filePath) {
  if (filePath.includes('node_modules') || filePath.includes('.backup') || filePath.endsWith('verify-frontend.js') || filePath.endsWith('find-black-text.js') || filePath.endsWith('final-verification.js')) {
    return;
  }

  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  results.filesScanned++;

  // Check for old branding
  oldPatterns.branding.forEach(pattern => {
    const matches = content.match(pattern);
    if (matches) {
      results.oldBranding.push({ file: filePath, pattern: pattern.source, count: matches.length });
    }
  });

  // Check for black text
  lines.forEach((line, index) => {
    oldPatterns.blackText.forEach(pattern => {
      if (pattern.test(line) && line.includes('color')) {
        const isTextColor = !line.includes('background') && !line.includes('border') && !line.includes('shadow');
        if (isTextColor) {
          results.blackText.push({ file: path.relative(srcPath, filePath), line: index + 1 });
        }
      }
    });
  });

  // Count correct branding
  const brandingMatches = content.match(goodPatterns.branding);
  if (brandingMatches) {
    results.correctBranding += brandingMatches.length;
  }

  // Count correct theme colors
  goodPatterns.theme.forEach(pattern => {
    const matches = content.match(pattern);
    if (matches) {
      results.correctTheme += matches.length;
    }
  });
}

function scanDirectory(dir) {
  const files = fs.readdirSync(dir);

  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      scanDirectory(filePath);
    } else if (file.endsWith('.js') || file.endsWith('.jsx') || file.endsWith('.css')) {
      scanFile(filePath);
    }
  });
}

// Run scan
console.log('🔍 FINAL COMPREHENSIVE VERIFICATION');
console.log('═══════════════════════════════════════════════════\n');

scanDirectory(srcPath);

// Print results
console.log('📊 SCAN RESULTS');
console.log('───────────────────────────────────────────────────');
console.log(`Files Scanned: ${results.filesScanned}`);
console.log('');

console.log('🏢 BRANDING CHECK');
console.log('───────────────────────────────────────────────────');
console.log(`✓ "Kentech Phones" found: ${results.correctBranding} times`);
console.log(`✓ Old branding found: ${results.oldBranding.length} instances`);
if (results.oldBranding.length > 0) {
  console.log('❌ OLD BRANDING DETECTED:');
  results.oldBranding.forEach(item => {
    console.log(`  - ${item.file}: ${item.pattern} (${item.count}x)`);
  });
}
console.log('');

console.log('🎨 THEME CHECK');
console.log('───────────────────────────────────────────────────');
console.log(`✓ Theme colors (#007BFF, #FFC107, #6c757d, #333): ${results.correctTheme} times`);
console.log(`✓ Black text (#000) found: ${results.blackText.length} instances`);
if (results.blackText.length > 0) {
  console.log('❌ BLACK TEXT DETECTED:');
  results.blackText.forEach(item => {
    console.log(`  - ${item.file}:${item.line}`);
  });
}
console.log('');

console.log('📱 NAVBAR CHECK');
console.log('───────────────────────────────────────────────────');
console.log(`${results.navbarCheck.hasLogo ? '✓' : '❌'} Logo display: ${results.navbarCheck.hasLogo ? 'CONFIGURED' : 'MISSING'}`);
console.log(`${results.navbarCheck.hasSiteName ? '✓' : '❌'} Company name display: ${results.navbarCheck.hasSiteName ? 'CONFIGURED' : 'MISSING'}`);
console.log(`${results.navbarCheck.hasTagline ? '✓' : '❌'} Tagline display: ${results.navbarCheck.hasTagline ? 'CONFIGURED' : 'MISSING'}`);
console.log('');

console.log('⚙️  SETTINGS CHECK');
console.log('───────────────────────────────────────────────────');
console.log(`${results.settingsCheck.siteName === 'Kentech Phones' ? '✓' : '❌'} Site name: ${results.settingsCheck.siteName || 'NOT SET'}`);
console.log(`${results.settingsCheck.bankDetails ? '✓' : '❌'} Bank details: ${results.settingsCheck.bankDetails ? 'CONFIGURED' : 'MISSING'}`);
console.log('');

const allPassed = results.oldBranding.length === 0 &&
                  results.blackText.length === 0 &&
                  results.navbarCheck.hasLogo &&
                  results.navbarCheck.hasSiteName &&
                  results.settingsCheck.siteName === 'Kentech Phones';

console.log('═══════════════════════════════════════════════════');
if (allPassed) {
  console.log('✅ ALL CHECKS PASSED!');
  console.log('✅ Frontend is fully rebranded');
  console.log('✅ No black text (#000) found');
  console.log('✅ Company name will display in header');
} else {
  const issues = [];
  if (results.oldBranding.length > 0) issues.push('old branding');
  if (results.blackText.length > 0) issues.push('black text');
  if (!results.navbarCheck.hasSiteName) issues.push('navbar config');
  if (results.settingsCheck.siteName !== 'Kentech Phones') issues.push('settings');

  console.log(`⚠️  ISSUES FOUND: ${issues.join(', ')}`);
}
console.log('═══════════════════════════════════════════════════');
