const fs = require('fs');
const path = require('path');

const code = fs.readFileSync('app.js', 'utf8');

// Find all occurrences of "id:"
const idMatches = [];
const idRegex = /id:\s*["']([^"']+)["']/g;
let m;
while ((m = idRegex.exec(code)) !== null) {
  idMatches.push({ id: m[1], index: m.index });
}

console.log('Total id entries:', idMatches.length);

// Also let's check recipe definitions or data structures
// Look for recipes array
console.log('Sample of app.js start:');
console.log(code.substring(0, 500));

// Let's find every place where image: is specified or NOT specified in recipe objects
// Let's parse recipes by finding objects with id, name, etc.
let missingImage = [];
for (let i = 0; i < idMatches.length; i++) {
  const current = idMatches[i];
  const nextIndex = i + 1 < idMatches.length ? idMatches[i + 1].index : current.index + 1500;
  const chunk = code.substring(current.index, Math.min(current.index + 1500, nextIndex));
  
  const nameMatch = chunk.match(/name:\s*["']([^"']+)["']/);
  const imgMatch = chunk.match(/image:\s*["']([^"']+)["']/);

  const name = nameMatch ? nameMatch[1] : 'UNKNOWN';
  const img = imgMatch ? imgMatch[1] : null;

  if (!img) {
    missingImage.push({ id: current.id, name, img: 'NO_IMAGE_FIELD' });
  } else {
    const fullPath = path.resolve(__dirname, img);
    if (!fs.existsSync(fullPath)) {
      missingImage.push({ id: current.id, name, img, reason: 'FILE_NOT_FOUND' });
    } else {
      const stats = fs.statSync(fullPath);
      if (stats.size < 1000) {
        missingImage.push({ id: current.id, name, img, size: stats.size, reason: 'TOO_SMALL_OR_EMPTY' });
      }
    }
  }
}

console.log('Missing/Suspicious images:');
console.log(JSON.stringify(missingImage, null, 2));
