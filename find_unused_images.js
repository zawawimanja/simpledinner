const fs = require('fs');
const vm = require('vm');

const code = fs.readFileSync('app.js', 'utf8');
const match = code.match(/const RECIPES = (\[[\s\S]*?\]);\s*const HEALTH_METRICS/);
const recipes = vm.runInNewContext(match[1]);

const allImages = fs.readdirSync('images');
const usedImages = new Set();
for (const r of recipes) {
  if (r.image) {
    usedImages.add(r.image.replace(/^images\//, ''));
  }
}

const unusedImages = allImages.filter(f => !usedImages.has(f));
console.log('Total files in images/:', allImages.length);
console.log('Used images in RECIPES:', usedImages.size);
console.log('Unused images in images/:', unusedImages);
