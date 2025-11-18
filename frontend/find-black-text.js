// Script to find all black text usage
const fs = require('fs');
const path = require('path');

const srcPath = path.join(__dirname, 'src');
const blackTextPatterns = [
  /color:\s*#000(?!0)/gi,  // #000 but not #0000
  /color:\s*#000000/gi,     // #000000
  /color:\s*black/gi,       // color: black
  /['"]color['"]\s*:\s*['"]#000(?!0)['"]/gi,  // React inline "color": "#000"
  /['"]color['"]\s*:\s*['"]#000000['"]/gi,    // React inline "color": "#000000"
  /['"]color['"]\s*:\s*['"]black['"]/gi,      // React inline "color": "black"
];

const results = [];

function scanFile(filePath) {
  if (filePath.includes('node_modules') || filePath.includes('.backup')) {
    return;
  }

  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');

  lines.forEach((line, index) => {
    blackTextPatterns.forEach(pattern => {
      if (pattern.test(line)) {
        // Check if it's actually for text color (not background, border, shadow, etc.)
        const isTextColor = !line.includes('background') &&
                          !line.includes('border') &&
                          !line.includes('shadow') &&
                          !line.includes('backdrop') &&
                          line.includes('color');

        if (isTextColor) {
          results.push({
            file: path.relative(srcPath, filePath),
            line: index + 1,
            content: line.trim()
          });
        }
      }
    });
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

console.log('🔍 Searching for black text color usage...\n');
scanDirectory(srcPath);

console.log('═══════════════════════════════════════════════════');
console.log(`Found ${results.length} instances of BLACK TEXT color`);
console.log('═══════════════════════════════════════════════════\n');

if (results.length > 0) {
  results.forEach(result => {
    console.log(`📄 ${result.file}:${result.line}`);
    console.log(`   ${result.content}`);
    console.log('');
  });
}
