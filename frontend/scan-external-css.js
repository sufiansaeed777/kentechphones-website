const fs = require('fs');
const path = require('path');

// Kentech Phones Theme Colors
const THEME = {
  primaryBlue: '#007BFF',
  yellow: '#FFC107',
  darkGray: '#333333',
  white: '#ffffff',
  gray: '#6c757d'
};

// Project CSS files (exclude node_modules and build)
const CSS_FILES = [
  '/mnt/c/Users/Administrator/Kentechphones/frontend/src/styles/PaymentModals.css',
  '/mnt/c/Users/Administrator/Kentechphones/frontend/src/App.css',
  '/mnt/c/Users/Administrator/Kentechphones/frontend/src/index.css',
  '/mnt/c/Users/Administrator/Kentechphones/frontend/src/styles/admin.css'
];

// Forbidden patterns with enhanced detection
const FORBIDDEN_PATTERNS = {
  blackColors: [
    /#000\b/gi,                    // #000 (word boundary)
    /#000000/gi,                   // #000000
    /color:\s*black\b/gi,          // color: black
    /color:\s*#000\b/gi,           // color: #000
    /color:\s*#000000/gi,          // color: #000000
    /background:\s*black\b/gi,     // background: black
    /background:\s*#000\b/gi,      // background: #000
    /background:\s*#000000/gi,     // background: #000000
    /background-color:\s*black\b/gi,
    /background-color:\s*#000\b/gi,
    /background-color:\s*#000000/gi,
    /border.*:\s*.*#000\b/gi,      // border with #000
    /border.*:\s*.*#000000/gi,     // border with #000000
    /border.*:\s*.*black\b/gi,     // border with black
    /rgba\(\s*0\s*,\s*0\s*,\s*0/gi // rgba(0, 0, 0, ...)
  ],
  oldBranding: [
    /gadgets\s+xperts/gi,
    /daniel\s+repairs/gi,
    /gadgetsxperts/gi,
    /danielrepairs/gi,
    /daniel[\s-]?repairs/gi,
    /gadgets[\s-]?xperts/gi
  ]
};

// Color usage tracking
const COLOR_USAGE = {
  primaryBlue: 0,
  yellow: 0,
  darkGray: 0,
  white: 0,
  gray: 0,
  other: []
};

function findLineNumber(content, index) {
  const lines = content.substring(0, index).split('\n');
  return lines.length;
}

function trackColors(content) {
  const colorPatterns = [
    { name: 'primaryBlue', pattern: /#007BFF/gi },
    { name: 'yellow', pattern: /#FFC107/gi },
    { name: 'darkGray', pattern: /#333333/gi },
    { name: 'white', pattern: /#ffffff|#fff\b/gi },
    { name: 'gray', pattern: /#6c757d/gi }
  ];

  colorPatterns.forEach(({ name, pattern }) => {
    const matches = content.match(pattern);
    if (matches) {
      COLOR_USAGE[name] += matches.length;
    }
  });

  // Find other colors (hex patterns)
  const hexPattern = /#[0-9A-Fa-f]{3,6}\b/g;
  const allHexColors = content.match(hexPattern) || [];
  allHexColors.forEach(color => {
    const normalized = color.toLowerCase();
    if (
      !normalized.match(/#007bff/i) &&
      !normalized.match(/#ffc107/i) &&
      !normalized.match(/#333333/i) &&
      !normalized.match(/#fff\b|#ffffff/i) &&
      !normalized.match(/#6c757d/i)
    ) {
      COLOR_USAGE.other.push(color);
    }
  });
}

function scanFile(filePath) {
  const fileName = path.basename(filePath);
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');

  const result = {
    file: filePath.replace('/mnt/c/Users/Administrator/Kentechphones/frontend/', ''),
    fileName: fileName,
    totalLines: lines.length,
    fileSize: (fs.statSync(filePath).size / 1024).toFixed(2) + ' KB',
    blackColors: [],
    oldBranding: [],
    rules: 0,
    selectors: 0
  };

  // Count CSS rules (rough estimate)
  const ruleMatches = content.match(/\{[^}]*\}/g);
  result.rules = ruleMatches ? ruleMatches.length : 0;

  // Count selectors (rough estimate)
  const selectorMatches = content.match(/[^{}\s][^{]*\{/g);
  result.selectors = selectorMatches ? selectorMatches.length : 0;

  // Scan for black colors
  FORBIDDEN_PATTERNS.blackColors.forEach(pattern => {
    let match;
    const regex = new RegExp(pattern.source, pattern.flags);
    while ((match = regex.exec(content)) !== null) {
      const lineNum = findLineNumber(content, match.index);
      const lineContent = lines[lineNum - 1].trim();
      result.blackColors.push({
        line: lineNum,
        match: match[0],
        context: lineContent.length > 80 ? lineContent.substring(0, 80) + '...' : lineContent
      });
    }
  });

  // Remove duplicates from blackColors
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
  FORBIDDEN_PATTERNS.oldBranding.forEach(pattern => {
    let match;
    const regex = new RegExp(pattern.source, pattern.flags);
    while ((match = regex.exec(content)) !== null) {
      const lineNum = findLineNumber(content, match.index);
      const lineContent = lines[lineNum - 1].trim();
      result.oldBranding.push({
        line: lineNum,
        match: match[0],
        context: lineContent.length > 80 ? lineContent.substring(0, 80) + '...' : lineContent
      });
    }
  });

  // Track color usage
  trackColors(content);

  return result;
}

// Main execution
console.log('🎨 EXTERNAL CSS COMPREHENSIVE SCAN');
console.log('=====================================\n');

const results = {
  scanDate: new Date().toISOString(),
  totalFiles: CSS_FILES.length,
  filesScanned: 0,
  filesWithIssues: 0,
  cleanFiles: 0,
  totalBlackColors: 0,
  totalOldBranding: 0,
  files: [],
  colorUsage: COLOR_USAGE,
  status: 'UNKNOWN'
};

CSS_FILES.forEach(filePath => {
  if (!fs.existsSync(filePath)) {
    console.log(`⚠️  File not found: ${filePath}\n`);
    return;
  }

  results.filesScanned++;
  const fileResult = scanFile(filePath);
  results.files.push(fileResult);

  const hasIssues = fileResult.blackColors.length > 0 || fileResult.oldBranding.length > 0;
  if (hasIssues) {
    results.filesWithIssues++;
    results.totalBlackColors += fileResult.blackColors.length;
    results.totalOldBranding += fileResult.oldBranding.length;
  } else {
    results.cleanFiles++;
  }

  console.log(`📄 ${fileResult.fileName}`);
  console.log(`   Path: ${fileResult.file}`);
  console.log(`   Size: ${fileResult.fileSize}`);
  console.log(`   Lines: ${fileResult.totalLines}`);
  console.log(`   Rules: ${fileResult.rules}`);
  console.log(`   Selectors: ${fileResult.selectors}`);
  console.log(`   Black colors: ${fileResult.blackColors.length}`);
  console.log(`   Old branding: ${fileResult.oldBranding.length}`);
  console.log(`   Status: ${hasIssues ? '❌ ISSUES FOUND' : '✅ CLEAN'}\n`);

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
});

results.status = results.filesWithIssues === 0 ? 'CLEAN' : 'ISSUES_FOUND';

console.log('=====================================');
console.log('📊 SCAN SUMMARY\n');
console.log(`Total CSS files scanned: ${results.filesScanned}`);
console.log(`Files with issues: ${results.filesWithIssues}`);
console.log(`Clean files: ${results.cleanFiles}`);
console.log(`Total black colors found: ${results.totalBlackColors}`);
console.log(`Total old branding found: ${results.totalOldBranding}\n`);

console.log('🎨 THEME COLOR USAGE:\n');
console.log(`Primary Blue (#007BFF): ${COLOR_USAGE.primaryBlue} occurrences`);
console.log(`Yellow (#FFC107): ${COLOR_USAGE.yellow} occurrences`);
console.log(`Dark Gray (#333333): ${COLOR_USAGE.darkGray} occurrences`);
console.log(`White (#fff/#ffffff): ${COLOR_USAGE.white} occurrences`);
console.log(`Gray (#6c757d): ${COLOR_USAGE.gray} occurrences`);
if (COLOR_USAGE.other.length > 0) {
  console.log(`\n⚠️  Other colors found: ${[...new Set(COLOR_USAGE.other)].join(', ')}`);
}

console.log('\n=====================================');
console.log(results.status === 'CLEAN' ? '✅ ALL CSS FILES CLEAN!' : '❌ ISSUES FOUND - REVIEW REQUIRED');
console.log('=====================================\n');

// Save JSON report
const reportPath = '/mnt/c/Users/Administrator/Kentechphones/frontend/external-css-scan-report.json';
fs.writeFileSync(reportPath, JSON.stringify(results, null, 2));
console.log(`📄 Detailed JSON report saved to: external-css-scan-report.json\n`);

process.exit(results.filesWithIssues > 0 ? 1 : 0);
