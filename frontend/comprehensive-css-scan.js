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

// Forbidden patterns
const FORBIDDEN_PATTERNS = {
  blackColors: [
    /#000\b/g,           // #000 (word boundary)
    /#000000/g,          // #000000
    /color:\s*black/gi,  // color: black
    /color:\s*'black'/gi,// color: 'black'
    /color:\s*"black"/gi,// color: "black"
    /background:\s*black/gi,
    /background:\s*'black'/gi,
    /background:\s*"black"/gi,
    /backgroundColor:\s*['"]#000['"]/g,
    /backgroundColor:\s*['"]#000000['"]/g,
    /border.*#000\b/g,
    /border.*#000000/g
  ],
  oldBranding: [
    /gadgets\s+xperts/gi,
    /daniel\s+repairs/gi,
    /gadgetsxperts/gi,
    /danielrepairs/gi
  ]
};

// CSS patterns to scan
const CSS_PATTERNS = {
  inlineStyles: /style=\{\{[^}]*\}\}/g,
  styleObjects: /const\s+\w+\s*=\s*\{[^}]*color[^}]*\}/g,
  templateLiterals: /`[^`]*style[^`]*`/g,
  styleTags: /<style[^>]*>[\s\S]*?<\/style>/g,
  cssInJS: /styled\.[^`]*`[\s\S]*?`/g
};

function scanDirectory(dir, results = {
  totalFiles: 0,
  filesScanned: 0,
  inlineStyles: 0,
  styleObjects: 0,
  templateLiterals: 0,
  styleTags: 0,
  cssInJS: 0,
  blackColorsFound: [],
  oldBrandingFound: [],
  filesWithIssues: [],
  cleanFiles: []
}) {
  const items = fs.readdirSync(dir);

  items.forEach(item => {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      if (!item.includes('node_modules') && !item.includes('.git') && !item.includes('build')) {
        scanDirectory(fullPath, results);
      }
    } else if (item.endsWith('.js') || item.endsWith('.jsx') || item.endsWith('.tsx') || item.endsWith('.ts')) {
      results.totalFiles++;
      const content = fs.readFileSync(fullPath, 'utf8');
      const fileIssues = {
        file: fullPath.replace('/mnt/c/Users/Administrator/Kentechphones/frontend/', ''),
        blackColors: [],
        oldBranding: [],
        cssPatterns: {
          inlineStyles: 0,
          styleObjects: 0,
          templateLiterals: 0,
          styleTags: 0,
          cssInJS: 0
        }
      };

      // Count CSS patterns
      const inlineMatches = content.match(CSS_PATTERNS.inlineStyles);
      if (inlineMatches) {
        fileIssues.cssPatterns.inlineStyles = inlineMatches.length;
        results.inlineStyles += inlineMatches.length;
      }

      const styleObjMatches = content.match(CSS_PATTERNS.styleObjects);
      if (styleObjMatches) {
        fileIssues.cssPatterns.styleObjects = styleObjMatches.length;
        results.styleObjects += styleObjMatches.length;
      }

      const templateMatches = content.match(CSS_PATTERNS.templateLiterals);
      if (templateMatches) {
        fileIssues.cssPatterns.templateLiterals = templateMatches.length;
        results.templateLiterals += templateMatches.length;
      }

      const styleTagMatches = content.match(CSS_PATTERNS.styleTags);
      if (styleTagMatches) {
        fileIssues.cssPatterns.styleTags = styleTagMatches.length;
        results.styleTags += styleTagMatches.length;
      }

      const cssInJSMatches = content.match(CSS_PATTERNS.cssInJS);
      if (cssInJSMatches) {
        fileIssues.cssPatterns.cssInJS = cssInJSMatches.length;
        results.cssInJS += cssInJSMatches.length;
      }

      // Check for black colors
      FORBIDDEN_PATTERNS.blackColors.forEach(pattern => {
        const matches = content.match(pattern);
        if (matches) {
          matches.forEach(match => {
            const lines = content.substring(0, content.indexOf(match)).split('\n');
            fileIssues.blackColors.push({
              pattern: match,
              line: lines.length
            });
          });
        }
      });

      // Check for old branding
      FORBIDDEN_PATTERNS.oldBranding.forEach(pattern => {
        const matches = content.match(pattern);
        if (matches) {
          matches.forEach(match => {
            const lines = content.substring(0, content.indexOf(match)).split('\n');
            fileIssues.oldBranding.push({
              pattern: match,
              line: lines.length
            });
          });
        }
      });

      // Categorize file
      if (fileIssues.blackColors.length > 0 || fileIssues.oldBranding.length > 0) {
        results.filesWithIssues.push(fileIssues);
        results.blackColorsFound.push(...fileIssues.blackColors);
        results.oldBrandingFound.push(...fileIssues.oldBranding);
      } else if (
        fileIssues.cssPatterns.inlineStyles > 0 ||
        fileIssues.cssPatterns.styleObjects > 0 ||
        fileIssues.cssPatterns.templateLiterals > 0 ||
        fileIssues.cssPatterns.styleTags > 0 ||
        fileIssues.cssPatterns.cssInJS > 0
      ) {
        results.cleanFiles.push(fileIssues);
      }

      results.filesScanned++;
    }
  });

  return results;
}

// Run scan
console.log('🔍 COMPREHENSIVE CSS SCAN STARTED');
console.log('==================================\n');

const srcDir = '/mnt/c/Users/Administrator/Kentechphones/frontend/src';
const results = scanDirectory(srcDir);

console.log('📊 SCAN RESULTS:\n');
console.log(`Total JS/JSX files scanned: ${results.filesScanned}`);
console.log(`Files with CSS code: ${results.cleanFiles.length + results.filesWithIssues.length}`);
console.log(`Files with issues: ${results.filesWithIssues.length}`);
console.log(`Clean files: ${results.cleanFiles.length}\n`);

console.log('🎨 CSS PATTERNS FOUND:\n');
console.log(`Inline styles (style={{...}}): ${results.inlineStyles}`);
console.log(`Style objects (const style = {...}): ${results.styleObjects}`);
console.log(`Template literals with CSS: ${results.templateLiterals}`);
console.log(`<style> tags: ${results.styleTags}`);
console.log(`CSS-in-JS (styled.): ${results.cssInJS}\n`);

console.log('❌ ISSUES FOUND:\n');
console.log(`Black colors: ${results.blackColorsFound.length}`);
console.log(`Old branding: ${results.oldBrandingFound.length}\n`);

if (results.filesWithIssues.length > 0) {
  console.log('⚠️  FILES WITH ISSUES:\n');
  results.filesWithIssues.forEach(file => {
    console.log(`\n📁 ${file.file}`);
    if (file.blackColors.length > 0) {
      console.log(`  ❌ Black colors: ${file.blackColors.length}`);
      file.blackColors.forEach(issue => {
        console.log(`     Line ${issue.line}: ${issue.pattern}`);
      });
    }
    if (file.oldBranding.length > 0) {
      console.log(`  ❌ Old branding: ${file.oldBranding.length}`);
      file.oldBranding.forEach(issue => {
        console.log(`     Line ${issue.line}: ${issue.pattern}`);
      });
    }
  });
} else {
  console.log('✅ NO ISSUES FOUND - ALL FILES CLEAN!\n');
}

// Generate JSON report
const report = {
  scanDate: new Date().toISOString(),
  summary: {
    totalFiles: results.filesScanned,
    filesWithCSS: results.cleanFiles.length + results.filesWithIssues.length,
    filesWithIssues: results.filesWithIssues.length,
    cleanFiles: results.cleanFiles.length,
    totalInlineStyles: results.inlineStyles,
    totalStyleObjects: results.styleObjects,
    totalTemplateLiterals: results.templateLiterals,
    totalStyleTags: results.styleTags,
    totalCSSInJS: results.cssInJS,
    blackColorsFound: results.blackColorsFound.length,
    oldBrandingFound: results.oldBrandingFound.length,
    status: results.filesWithIssues.length === 0 ? 'CLEAN' : 'ISSUES_FOUND'
  },
  filesWithIssues: results.filesWithIssues,
  cleanFiles: results.cleanFiles.map(f => ({
    file: f.file,
    cssPatterns: f.cssPatterns
  }))
};

fs.writeFileSync(
  '/mnt/c/Users/Administrator/Kentechphones/frontend/css-scan-report.json',
  JSON.stringify(report, null, 2)
);

console.log('\n📄 Detailed report saved to: css-scan-report.json\n');
console.log('==================================');
console.log(results.filesWithIssues.length === 0 ? '✅ SCAN COMPLETE - ALL CLEAN!' : '⚠️  SCAN COMPLETE - ISSUES FOUND');
console.log('==================================');
