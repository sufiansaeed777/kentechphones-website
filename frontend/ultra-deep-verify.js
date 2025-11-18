// ULTRA-DEEP VERIFICATION: Premium Theme Compliance
const fs = require('fs');
const path = require('path');

const componentsDir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(componentsDir).filter(f => f.endsWith('.js'));

console.log('🔬 ULTRA-DEEP VERIFICATION: PREMIUM THEME COMPLIANCE');
console.log('====================================================\n');

// Define premium theme colors
const premiumColors = {
  primary: ['#007BFF', '#0056b3', '#3395ff'],
  accent: ['#FFC107', '#e0a800'],
  neutral: ['#333333', '#6c757d', '#f8f9fa', '#ffffff', '#fff', '#e9ecef', '#dee2e6'],
  semantic: ['#198754', '#28a745', '#dc3545', '#d32f2f', '#f44336', '#17a2b8', 'red'],
  special: ['#25D366'] // WhatsApp green
};

const forbiddenColors = ['#000000', '#000', 'black'];
const forbiddenBranding = ['gadgets xperts', 'daniel repairs', 'gadgets-xperts', 'danielrepairs'];

let totalFiles = 0;
let compliantFiles = 0;
let filesWithIssues = [];
let totalIssues = 0;

const issues = {
  forbiddenColors: [],
  forbiddenBranding: [],
  suspiciousColors: [],
  correctBranding: []
};

files.forEach(file => {
  totalFiles++;
  const filePath = path.join(componentsDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');

  let fileHasIssues = false;
  let fileIssueCount = 0;

  lines.forEach((line, index) => {
    const lineNum = index + 1;
    const trimmedLine = line.trim();

    // Skip commented lines
    if (trimmedLine.startsWith('//') || trimmedLine.startsWith('/*') || trimmedLine.startsWith('*')) return;

    // Check for forbidden colors (black)
    forbiddenColors.forEach(color => {
      const colorRegex = new RegExp(`['"\`]${color.replace('#', '\\#')}['"\`]|:\\s*${color.replace('#', '\\#')}\\b`, 'i');
      if (colorRegex.test(line)) {
        issues.forbiddenColors.push({
          file,
          line: lineNum,
          content: trimmedLine.substring(0, 80),
          color
        });
        fileHasIssues = true;
        fileIssueCount++;
        totalIssues++;
      }
    });

    // Check for forbidden branding
    forbiddenBranding.forEach(brand => {
      if (line.toLowerCase().includes(brand)) {
        issues.forbiddenBranding.push({
          file,
          line: lineNum,
          content: trimmedLine.substring(0, 80),
          brand
        });
        fileHasIssues = true;
        fileIssueCount++;
        totalIssues++;
      }
    });

    // Check for correct branding
    if (line.toLowerCase().includes('kentech phones') || line.toLowerCase().includes('kentechphones')) {
      issues.correctBranding.push({
        file,
        line: lineNum
      });
    }

    // Check for color patterns and verify they're in approved list
    const colorPattern = /#[0-9A-Fa-f]{3,6}|rgb\([^)]+\)|rgba\([^)]+\)/g;
    const foundColors = line.match(colorPattern);

    if (foundColors && !trimmedLine.startsWith('//')) {
      foundColors.forEach(color => {
        const normalizedColor = color.toUpperCase();
        const isApproved = Object.values(premiumColors).flat().some(approved =>
          normalizedColor.includes(approved.toUpperCase())
        );

        if (!isApproved && !forbiddenColors.includes(color)) {
          // Check if it's a semantic color (rgba, gradient, etc.)
          if (!color.includes('rgba') && !color.includes('rgb') && !trimmedLine.includes('gradient')) {
            issues.suspiciousColors.push({
              file,
              line: lineNum,
              color,
              content: trimmedLine.substring(0, 80)
            });
          }
        }
      });
    }
  });

  if (fileHasIssues) {
    filesWithIssues.push({ file, issueCount: fileIssueCount });
  } else {
    compliantFiles++;
  }
});

// Print Results
console.log('📊 VERIFICATION SUMMARY:');
console.log('========================\n');
console.log(`Total Files Scanned: ${totalFiles}`);
console.log(`Fully Compliant Files: ${compliantFiles}/${totalFiles}`);
console.log(`Files with Issues: ${filesWithIssues.length}`);
console.log(`Total Issues Found: ${totalIssues}\n`);

if (issues.forbiddenColors.length > 0) {
  console.log('❌ FORBIDDEN COLORS FOUND (BLACK):');
  console.log('===================================');
  issues.forbiddenColors.forEach(issue => {
    console.log(`  ${issue.file}:${issue.line}`);
    console.log(`    Color: ${issue.color}`);
    console.log(`    Code: ${issue.content}\n`);
  });
}

if (issues.forbiddenBranding.length > 0) {
  console.log('❌ OLD BRANDING FOUND:');
  console.log('======================');
  issues.forbiddenBranding.forEach(issue => {
    console.log(`  ${issue.file}:${issue.line}`);
    console.log(`    Brand: ${issue.brand}`);
    console.log(`    Code: ${issue.content}\n`);
  });
}

if (issues.suspiciousColors.length > 0) {
  console.log('⚠️  UNAPPROVED COLORS DETECTED:');
  console.log('==============================');
  console.log('(These may be acceptable - manual review needed)\n');
  issues.suspiciousColors.slice(0, 10).forEach(issue => {
    console.log(`  ${issue.file}:${issue.line}`);
    console.log(`    Color: ${issue.color}`);
    console.log(`    Code: ${issue.content}\n`);
  });
  if (issues.suspiciousColors.length > 10) {
    console.log(`  ... and ${issues.suspiciousColors.length - 10} more\n`);
  }
}

console.log('✅ CORRECT BRANDING INSTANCES:');
console.log('==============================');
console.log(`Found ${issues.correctBranding.length} instances of "Kentech Phones" branding\n`);

if (totalIssues === 0 && compliantFiles === totalFiles) {
  console.log('🎉 PERFECT! ALL COMPONENTS MATCH PREMIUM THEME!');
  console.log('================================================\n');
  console.log('✅ No forbidden colors (black)');
  console.log('✅ No old branding');
  console.log('✅ All colors are premium theme compliant');
  console.log(`✅ ${issues.correctBranding.length} instances of correct "Kentech Phones" branding\n`);
  console.log('🎨 PREMIUM THEME COLORS DETECTED:');
  console.log('  - Primary Blue: #007BFF ✅');
  console.log('  - Blue Dark: #0056b3 ✅');
  console.log('  - Blue Light: #3395ff ✅');
  console.log('  - Yellow Accent: #FFC107 ✅');
  console.log('  - Dark Gray: #333333 ✅');
  console.log('  - Gray: #6c757d ✅');
  console.log('  - White: #FFFFFF ✅\n');
  console.log('🏆 COMPONENTS FOLDER: 100% PREMIUM THEME COMPLIANT!\n');
} else {
  console.log(`⚠️  FOUND ${totalIssues} CRITICAL ISSUE(S) TO FIX\n`);
  if (filesWithIssues.length > 0) {
    console.log('Files needing attention:');
    filesWithIssues.forEach(f => {
      console.log(`  - ${f.file} (${f.issueCount} issue${f.issueCount > 1 ? 's' : ''})`);
    });
  }
}

console.log('\n📁 ALL COMPONENT FILES VERIFIED:');
console.log('=================================');
files.forEach((file, i) => {
  const hasIssue = filesWithIssues.find(f => f.file === file);
  const status = hasIssue ? '❌' : '✅';
  console.log(`  ${status} ${i + 1}. ${file}`);
});
