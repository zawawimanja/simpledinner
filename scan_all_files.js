const fs = require('fs');

const files = [
  'add_kampung_recipes.js',
  'add_nostalgic_recipes.js',
  'add_pantry_recipes.js',
  'app_old.js',
  'index.html'
];

for (const file of files) {
  if (!fs.existsSync(file)) continue;
  const content = fs.readFileSync(file, 'utf8');
  console.log(`=== File: ${file} ===`);
  const imgs = [...content.matchAll(/image:\s*["']([^"']+)["']/g)].map(m => m[1]);
  const imgTags = [...content.matchAll(/<img[^>]+src=["']([^"']+)["']/g)].map(m => m[1]);
  console.log(`image properties: ${imgs.length}, img src tags: ${imgTags.length}`);
  
  // check if any of these images don't exist
  const all = [...imgs, ...imgTags];
  const missing = all.filter(p => !fs.existsSync(p));
  if (missing.length > 0) {
    console.log(`Missing in ${file}:`, missing);
  }
}
