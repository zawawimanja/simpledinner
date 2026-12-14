const fs = require('fs');

const code = fs.readFileSync('app.js', 'utf8');

// Find all recipes where image is empty string or points to something missing
const recipeRegex = /\{\s*id:\s*["']([^"']+)["'],\s*name:\s*["']([^"']+)["'][\s\S]*?image:\s*["']([^"']*)["']/g;

let m;
const emptyImages = [];
while ((m = recipeRegex.exec(code)) !== null) {
  const id = m[1];
  const name = m[2];
  const image = m[3];
  if (!image || image.trim() === '') {
    emptyImages.push({ id, name, image: '(EMPTY)' });
  } else if (!fs.existsSync(image)) {
    emptyImages.push({ id, name, image, status: 'NOT_FOUND' });
  }
}

console.log('Recipes with empty or missing image:');
console.log(JSON.stringify(emptyImages, null, 2));

// Also let's check recent commits to see if other recipes were added without images!
