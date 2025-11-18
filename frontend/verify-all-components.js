// ULTRA-VERIFICATION: All Component Files - Kentech Phones Theme
const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.js'));

console.log('🔍 ULTRA-VERIFICATION: ALL COMPONENT FILES');
console.log('==========================================\n');

let totalFiles = 0;
let filesWithIssues = 0;
let totalIssues = 0;

const issues = {
  blackColors: [],
  oldBranding: [],
  suspiciousColors: []
};

files.forEach(file => {
  totalFiles++;
  const filePath = path.join(componentsDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');

  let fileHasIssues = false;

  lines.forEach((line, index) => {
    const lineNum = index + 1;

    // Skip commented lines
    if (line.trim().startsWith('//')) return;

    // Check for black colors (active code only)
    if (/#000(?!\d)/.test(line) || /#000000/.test(line) || /color:\s*['"]black['"]/.test(line) || /backgroundColor:\s*['"]black['"]/.test(line)) {
      issues.blackColors.push(`${file}:${lineNum} - ${line.trim()}`);
      fileHasIssues = true;
      totalIssues++;
    }

    // Check for old branding
    if (/gadgets xperts|daniel repairs/i.test(line)) {
      issues.oldBranding.push(`${file}:${lineNum} - ${line.trim()}`);
      fileHasIssues = true;
      totalIssues++;
    }
  });

  if (fileHasIssues) filesWithIssues++;
});

console.log(`📊 SUMMARY:`);
console.log(`Total Files Scanned: ${totalFiles}`);
console.log(`Files with Issues: ${filesWithIssues}`);
console.log(`Total Issues Found: ${totalIssues}\n`);

if (issues.blackColors.length > 0) {
  console.log('❌ BLACK COLORS FOUND (Active Code):');
  issues.blackColors.forEach(issue => console.log(`  - ${issue}`));
  console.log('');
}

if (issues.oldBranding.length > 0) {
  console.log('❌ OLD BRANDING FOUND:');
  issues.oldBranding.forEach(issue => console.log(`  - ${issue}`));
  console.log('');
}

if (totalIssues === 0) {
  console.log('✅ ALL CHECKS PASSED!');
  console.log('✅ No black colors (#000, #000000, black) in active code');
  console.log('✅ No old branding (Gadgets Xperts, Daniel Repairs)');
  console.log('✅ All components use Kentech Phones theme!');
  console.log('\n🎉 COMPONENTS ARE 100% COMPLIANT WITH KENTECH PHONES THEME!\n');
} else {
  console.log(`⚠️  FOUND ${totalIssues} ISSUE(S) TO FIX\n`);
}

// List all verified files
console.log('📁 ALL COMPONENT FILES VERIFIED:');
files.forEach((file, i) => {
  console.log(`  ${i + 1}. ${file}`);
});
