const fs = require('fs');
const path = require('path');

// REPLACEMENT STRATEGY:
// Replace #333333 and #333 with #6c757d (medium gray from Kentech theme)
// This prevents the "appears as black" issue

const DARK_GRAY_OLD = ['#333333', '#333'];
const MEDIUM_GRAY_NEW = '#6c757d';

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changeCount = 0;
  const originalContent = content;

  // Replace #333333 first (more specific)
  const count333333 = (content.match(/#333333/g) || []).length;
  content = content.replace(/#333333/g, MEDIUM_GRAY_NEW);
  changeCount += count333333;

  // Replace #333 (word boundary to avoid matching #3333, etc.)
  const count333 = (content.match(/#333\b/g) || []).length;
  content = content.replace(/#333\b/g, MEDIUM_GRAY_NEW);
  changeCount += count333;

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
  }

  return changeCount;
}

function scanDirectory(dir, results = { totalFiles: 0, totalChanges: 0, files: [] }) {
  const items = fs.readdirSync(dir);

  items.forEach(item => {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      if (!item.includes('node_modules') && !item.includes('.git') && !item.includes('build')) {
        scanDirectory(fullPath, results);
      }
    } else if (item.endsWith('.js') || item.endsWith('.jsx') || item.endsWith('.css')) {
      const changes = replaceInFile(fullPath);
      if (changes > 0) {
        results.totalFiles++;
        results.totalChanges += changes;
        results.files.push({
          file: fullPath.replace('/mnt/c/Users/Administrator/Kentechphones/frontend/', ''),
          changes: changes
        });
      }
    }
  });

  return results;
}

console.log('🎨 DARK GRAY COLOR REPLACEMENT');
console.log('='.repeat(80));
console.log('');
console.log(`Replacing: ${DARK_GRAY_OLD.join(', ')}`);
console.log(`With: ${MEDIUM_GRAY_NEW} (Medium Gray - Kentech Theme)`);
console.log('');
console.log('Scanning and replacing...');
console.log('');

const srcDir = '/mnt/c/Users/Administrator/Kentechphones/frontend/src';
const results = scanDirectory(srcDir);

console.log('='.repeat(80));
console.log('📊 REPLACEMENT SUMMARY');
console.log('');
console.log(`Total files modified: ${results.totalFiles}`);
console.log(`Total color replacements: ${results.totalChanges}`);
console.log('');

if (results.files.length > 0) {
  console.log('📄 FILES MODIFIED:');
  console.log('');
  results.files.forEach(f => {
    console.log(`  ${f.file} - ${f.changes} replacements`);
  });
}

console.log('');
console.log('='.repeat(80));
console.log('✅ REPLACEMENT COMPLETE!');
console.log('='.repeat(80));

// Save report
const report = {
  date: new Date().toISOString(),
  oldColors: DARK_GRAY_OLD,
  newColor: MEDIUM_GRAY_NEW,
  summary: {
    totalFiles: results.totalFiles,
    totalChanges: results.totalChanges
  },
  files: results.files
};

fs.writeFileSync(
  '/mnt/c/Users/Administrator/Kentechphones/frontend/dark-gray-replacement-report.json',
  JSON.stringify(report, null, 2)
);

console.log('📄 Report saved: dark-gray-replacement-report.json');
console.log('');
