// Comprehensive frontend verification script
const fs = require('fs');
const path = require('path');

const srcPath = path.join(__dirname, 'src');
const results = {
  oldBranding: [],
  oldColors: [],
  oldEmails: [],
  oldDomains: [],
  correctBranding: 0,
  correctColors: 0,
  filesScanned: 0
};

// Patterns to search for
const oldPatterns = {
  branding: [/Daniel Repairs/gi, /Gadgets Xperts/gi, /daniel(?!DB)/gi],
  colors: [/#555(?!5)/gi, /#666(?!6)/gi, /#888(?!8)/gi, /#999(?!9)/gi, /#f8f8f8/gi, /#fafafa/gi],
  emails: [/danielrepairs/gi],
  domains: [/danielrepairs\.co\.uk/gi]
};

const goodPatterns = {
  branding: /Kentech Phones/g,
  colors: [/#007BFF/gi, /#FFC107/gi, /#6c757d/gi]
};

function scanFile(filePath) {
  if (filePath.includes('node_modules') || filePath.includes('.backup')) {
    return;
  }

  const content = fs.readFileSync(filePath, 'utf8');
  results.filesScanned++;

  // Check for old branding
  oldPatterns.branding.forEach(pattern => {
    const matches = content.match(pattern);
    if (matches) {
      results.oldBranding.push({ file: filePath, pattern: pattern.source, count: matches.length });
    }
  });

  // Check for old colors
  oldPatterns.colors.forEach(pattern => {
    const matches = content.match(pattern);
    if (matches) {
      results.oldColors.push({ file: filePath, pattern: pattern.source, count: matches.length });
    }
  });

  // Check for old emails
  oldPatterns.emails.forEach(pattern => {
    const matches = content.match(pattern);
    if (matches) {
      results.oldEmails.push({ file: filePath, pattern: pattern.source, count: matches.length });
    }
  });

  // Check for old domains
  oldPatterns.domains.forEach(pattern => {
    const matches = content.match(pattern);
    if (matches) {
      results.oldDomains.push({ file: filePath, pattern: pattern.source, count: matches.length });
    }
  });

  // Count correct branding
  const brandingMatches = content.match(goodPatterns.branding);
  if (brandingMatches) {
    results.correctBranding += brandingMatches.length;
  }

  // Count correct colors
  goodPatterns.colors.forEach(pattern => {
    const matches = content.match(pattern);
    if (matches) {
      results.correctColors += matches.length;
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
console.log('🔍 Starting comprehensive frontend verification...\n');
scanDirectory(srcPath);

// Print results
console.log('═══════════════════════════════════════════════════');
console.log('📊 VERIFICATION RESULTS');
console.log('═══════════════════════════════════════════════════\n');

console.log(`✓ Files Scanned: ${results.filesScanned}`);
console.log(`✓ "Kentech Phones" found: ${results.correctBranding} times`);
console.log(`✓ Correct theme colors found: ${results.correctColors} times\n`);

if (results.oldBranding.length > 0) {
  console.log('❌ OLD BRANDING FOUND:');
  results.oldBranding.forEach(item => {
    console.log(`  - ${path.relative(srcPath, item.file)}: ${item.pattern} (${item.count}x)`);
  });
  console.log('');
}

if (results.oldColors.length > 0) {
  console.log('❌ OLD COLORS FOUND:');
  results.oldColors.forEach(item => {
    console.log(`  - ${path.relative(srcPath, item.file)}: ${item.pattern} (${item.count}x)`);
  });
  console.log('');
}

if (results.oldEmails.length > 0) {
  console.log('❌ OLD EMAILS FOUND:');
  results.oldEmails.forEach(item => {
    console.log(`  - ${path.relative(srcPath, item.file)}: ${item.pattern} (${item.count}x)`);
  });
  console.log('');
}

if (results.oldDomains.length > 0) {
  console.log('❌ OLD DOMAINS FOUND:');
  results.oldDomains.forEach(item => {
    console.log(`  - ${path.relative(srcPath, item.file)}: ${item.pattern} (${item.count}x)`);
  });
  console.log('');
}

const issuesFound = results.oldBranding.length + results.oldColors.length +
                    results.oldEmails.length + results.oldDomains.length;

console.log('═══════════════════════════════════════════════════');
if (issuesFound === 0) {
  console.log('✅ ALL CHECKS PASSED! Frontend is fully rebranded.');
} else {
  console.log(`⚠️  FOUND ${issuesFound} ISSUE(S) - Review above`);
}
console.log('═══════════════════════════════════════════════════');
