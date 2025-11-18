const fs = require('fs');

// Pages to scan
const PAGES = [
  { path: '/mnt/c/Users/Administrator/Kentechphones/frontend/src/pages/Home.js', name: 'Home.js' },
  { path: '/mnt/c/Users/Administrator/Kentechphones/frontend/src/pages/About.js', name: 'About.js' },
  { path: '/mnt/c/Users/Administrator/Kentechphones/frontend/src/pages/Contact.js', name: 'Contact.js' },
  { path: '/mnt/c/Users/Administrator/Kentechphones/frontend/src/pages/Location.js', name: 'Location.js' }
];

// Comprehensive patterns
const PATTERNS = {
  blackColors: [
    /#000\b/gi,
    /#000000/gi,
    /color:\s*black\b/gi,
    /background:\s*black\b/gi,
    /backgroundColor:\s*['"]black['"]/gi,
    /rgba\(\s*0\s*,\s*0\s*,\s*0/gi,
    /border.*#000\b/gi,
    /border.*black\b/gi
  ],
  oldBranding: [
    /gadgets\s+xperts/gi,
    /daniel\s+repairs/gi,
    /gadgetsxperts/gi,
    /danielrepairs/gi
  ],
  settingsUsage: [
    /useSettings/g,
    /settings\./g,
    /SettingsContext/g
  ],
  hardcodedContact: [
    /01474247707/g,
    /support@kentechphonesandrepairs\.co\.uk/gi,
    /24-25 New Rd/gi
  ]
};

function findLineNumber(content, index) {
  return content.substring(0, index).split('\n').length;
}

function scanFile(filePath, fileName) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');

  const result = {
    file: fileName,
    totalLines: lines.length,
    fileSize: (fs.statSync(filePath).size / 1024).toFixed(2) + ' KB',
    blackColors: [],
    oldBranding: [],
    settingsUsage: {
      useSettingsHook: 0,
      settingsReferences: 0,
      contextImport: false
    },
    hardcodedContact: [],
    inlineStyles: 0,
    status: 'UNKNOWN'
  };

  // Check for SettingsContext import
  if (content.includes('useSettings') && content.includes('SettingsContext')) {
    result.settingsUsage.contextImport = true;
  }

  // Count inline styles
  const styleMatches = content.match(/style=\{\{/g);
  result.inlineStyles = styleMatches ? styleMatches.length : 0;

  // Count settings usage
  const useSettingsMatches = content.match(/useSettings/g);
  result.settingsUsage.useSettingsHook = useSettingsMatches ? useSettingsMatches.length : 0;

  const settingsRefMatches = content.match(/settings\./g);
  result.settingsUsage.settingsReferences = settingsRefMatches ? settingsRefMatches.length : 0;

  // Scan for black colors
  PATTERNS.blackColors.forEach(pattern => {
    let match;
    const regex = new RegExp(pattern.source, pattern.flags);
    while ((match = regex.exec(content)) !== null) {
      const lineNum = findLineNumber(content, match.index);
      const lineContent = lines[lineNum - 1].trim();
      result.blackColors.push({
        line: lineNum,
        match: match[0],
        context: lineContent.length > 100 ? lineContent.substring(0, 100) + '...' : lineContent
      });
    }
  });

  // Remove duplicates
  const uniqueBlack = [];
  const seenBlack = new Set();
  result.blackColors.forEach(item => {
    const key = `${item.line}:${item.match}`;
    if (!seenBlack.has(key)) {
      seenBlack.add(key);
      uniqueBlack.push(item);
    }
  });
  result.blackColors = uniqueBlack;

  // Scan for old branding
  PATTERNS.oldBranding.forEach(pattern => {
    let match;
    const regex = new RegExp(pattern.source, pattern.flags);
    while ((match = regex.exec(content)) !== null) {
      const lineNum = findLineNumber(content, match.index);
      const lineContent = lines[lineNum - 1].trim();
      result.oldBranding.push({
        line: lineNum,
        match: match[0],
        context: lineContent
      });
    }
  });

  // Scan for hardcoded contact info
  PATTERNS.hardcodedContact.forEach(pattern => {
    let match;
    const regex = new RegExp(pattern.source, pattern.flags);
    while ((match = regex.exec(content)) !== null) {
      const lineNum = findLineNumber(content, match.index);
      const lineContent = lines[lineNum - 1].trim();
      result.hardcodedContact.push({
        line: lineNum,
        match: match[0],
        context: lineContent.length > 100 ? lineContent.substring(0, 100) + '...' : lineContent
      });
    }
  });

  // Determine status
  const hasIssues = result.blackColors.length > 0 || result.oldBranding.length > 0;
  result.status = hasIssues ? 'ISSUES_FOUND' : 'CLEAN';

  return result;
}

// Main execution
console.log('🔍 ULTRA-DEEP PAGE SCAN');
console.log('='.repeat(80));
console.log('\nScanning: Home, About, Contact, Location pages\n');

const results = {
  scanDate: new Date().toISOString(),
  totalFiles: PAGES.length,
  filesScanned: 0,
  filesWithIssues: 0,
  cleanFiles: 0,
  totalBlackColors: 0,
  totalOldBranding: 0,
  totalHardcodedContact: 0,
  files: [],
  status: 'UNKNOWN'
};

PAGES.forEach(({ path, name }) => {
  if (!fs.existsSync(path)) {
    console.log(`⚠️  File not found: ${path}\n`);
    return;
  }

  results.filesScanned++;
  const fileResult = scanFile(path, name);
  results.files.push(fileResult);

  const hasIssues = fileResult.status === 'ISSUES_FOUND';
  if (hasIssues) {
    results.filesWithIssues++;
    results.totalBlackColors += fileResult.blackColors.length;
    results.totalOldBranding += fileResult.oldBranding.length;
  } else {
    results.cleanFiles++;
  }
  results.totalHardcodedContact += fileResult.hardcodedContact.length;

  console.log(`📄 ${fileResult.file}`);
  console.log(`   Size: ${fileResult.fileSize} | Lines: ${fileResult.totalLines}`);
  console.log(`   Inline styles: ${fileResult.inlineStyles}`);
  console.log(`   Settings usage: ${fileResult.settingsUsage.settingsReferences} references`);
  console.log(`   Black colors: ${fileResult.blackColors.length}`);
  console.log(`   Old branding: ${fileResult.oldBranding.length}`);
  console.log(`   Hardcoded contact: ${fileResult.hardcodedContact.length}`);
  console.log(`   Status: ${hasIssues ? '❌ ISSUES' : '✅ CLEAN'}\n`);

  if (fileResult.blackColors.length > 0) {
    console.log('   ⚠️  BLACK COLORS FOUND:');
    fileResult.blackColors.forEach(issue => {
      console.log(`      Line ${issue.line}: ${issue.match}`);
      console.log(`         ${issue.context}`);
    });
    console.log('');
  }

  if (fileResult.oldBranding.length > 0) {
    console.log('   ⚠️  OLD BRANDING FOUND:');
    fileResult.oldBranding.forEach(issue => {
      console.log(`      Line ${issue.line}: ${issue.match}`);
      console.log(`         ${issue.context}`);
    });
    console.log('');
  }

  if (fileResult.hardcodedContact.length > 0) {
    console.log('   ℹ️  HARDCODED CONTACT INFO:');
    fileResult.hardcodedContact.forEach(issue => {
      console.log(`      Line ${issue.line}: ${issue.match}`);
    });
    console.log('');
  }
});

results.status = results.filesWithIssues === 0 ? 'CLEAN' : 'ISSUES_FOUND';

console.log('='.repeat(80));
console.log('📊 SCAN SUMMARY\n');
console.log(`Total pages scanned: ${results.filesScanned}`);
console.log(`Pages with issues: ${results.filesWithIssues}`);
console.log(`Clean pages: ${results.cleanFiles}`);
console.log(`Total black colors: ${results.totalBlackColors}`);
console.log(`Total old branding: ${results.totalOldBranding}`);
console.log(`Total hardcoded contact: ${results.totalHardcodedContact}\n`);

console.log('='.repeat(80));
console.log(results.status === 'CLEAN' ? '✅ ALL PAGES CLEAN!' : '❌ ISSUES FOUND');
console.log('='.repeat(80) + '\n');

// Save JSON report
fs.writeFileSync(
  '/mnt/c/Users/Administrator/Kentechphones/frontend/ultra-page-scan-report.json',
  JSON.stringify(results, null, 2)
);
console.log('📄 Report saved: ultra-page-scan-report.json\n');

process.exit(results.filesWithIssues > 0 ? 1 : 0);
