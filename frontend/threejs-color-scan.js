const fs = require('fs');
const path = require('path');

// Three.js component files
const THREEJS_COMPONENTS = [
  '/mnt/c/Users/Administrator/Kentechphones/frontend/src/components/AnimatedBackground.js',
  '/mnt/c/Users/Administrator/Kentechphones/frontend/src/components/AnimatedBackgroundContact.js',
  '/mnt/c/Users/Administrator/Kentechphones/frontend/src/components/MobileMenuAnimation.js'
];

function scanFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const fileName = path.basename(filePath);
  const lines = content.split('\n');

  const result = {
    file: fileName,
    blackColors: [],
    blueColors: [],
    otherColors: []
  };

  // Scan for Three.js color codes
  const colorPattern = /color:\s*(0x[0-9A-Fa-f]{6})/g;
  let match;

  while ((match = colorPattern.exec(content)) !== null) {
    const colorCode = match[1];
    const lineNum = content.substring(0, match.index).split('\n').length;
    const lineContent = lines[lineNum - 1].trim();

    const colorInfo = {
      line: lineNum,
      code: colorCode,
      context: lineContent
    };

    if (colorCode === '0x000000') {
      result.blackColors.push(colorInfo);
    } else if (colorCode === '0x007BFF' || colorCode === '0x007bff') {
      result.blueColors.push(colorInfo);
    } else {
      result.otherColors.push(colorInfo);
    }
  }

  return result;
}

console.log('🎨 THREE.JS COLOR SCAN');
console.log('='.repeat(60));
console.log('');

let totalBlack = 0;
let totalBlue = 0;
let allResults = [];

THREEJS_COMPONENTS.forEach(filePath => {
  if (!fs.existsSync(filePath)) {
    console.log(`⚠️  File not found: ${path.basename(filePath)}\n`);
    return;
  }

  const result = scanFile(filePath);
  allResults.push(result);

  console.log(`📄 ${result.file}`);
  console.log(`   Black colors (0x000000): ${result.blackColors.length}`);
  console.log(`   Blue colors (0x007BFF): ${result.blueColors.length}`);
  console.log(`   Other colors: ${result.otherColors.length}`);

  if (result.blackColors.length > 0) {
    console.log(`   ❌ BLACK COLORS FOUND:`);
    result.blackColors.forEach(c => {
      console.log(`      Line ${c.line}: ${c.code}`);
      console.log(`         ${c.context}`);
    });
  }

  if (result.blueColors.length > 0) {
    console.log(`   ✅ BLUE COLORS (Kentech theme):`);
    result.blueColors.forEach(c => {
      console.log(`      Line ${c.line}: ${c.code}`);
    });
  }

  console.log('');

  totalBlack += result.blackColors.length;
  totalBlue += result.blueColors.length;
});

console.log('='.repeat(60));
console.log('📊 SUMMARY');
console.log('');
console.log(`Total black colors (0x000000): ${totalBlack}`);
console.log(`Total blue colors (0x007BFF): ${totalBlue}`);
console.log('');
console.log('='.repeat(60));
console.log(totalBlack === 0 ? '✅ ALL THREE.JS COMPONENTS CLEAN!' : '❌ BLACK COLORS FOUND');
console.log('='.repeat(60));

process.exit(totalBlack > 0 ? 1 : 0);
