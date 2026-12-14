const fs = require('fs');

const content = fs.readFileSync('app.js', 'utf8');
const match = content.match(/const RECIPES = (\[[\s\S]*?\]);\r?\nconst HEALTH_METRICS = (\{[\s\S]*?\});\r?\nRECIPES/);
if (!match) {
  console.error('Failed to match RECIPES and HEALTH_METRICS');
  process.exit(1);
}
const recipes = eval(match[1]);
const health = eval('(' + match[2] + ')');
console.log('Total recipes in app.js:', recipes.length);

const html = fs.readFileSync('index.html', 'utf8');
const validCats = new Set([...html.matchAll(/data-category="([^"]+)"/g)].map(m => m[1]));
const validTags = new Set([...html.matchAll(/data-item="([^"]+)"/g)].map(m => m[1]));

let errors = 0;
const ids = new Set();
recipes.forEach(r => {
  if (ids.has(r.id)) { console.error('Duplicate ID:', r.id); errors++; }
  ids.add(r.id);
  if (!r.image || !fs.existsSync(r.image)) { console.error('Missing image:', r.id, r.image); errors++; }
  if (!health[r.id]) { console.error('Missing health metric:', r.id); errors++; }
  if (r.category !== 'all' && !validCats.has(r.category)) { console.error('Invalid category:', r.id, r.category); errors++; }
  r.pantryTags.forEach(t => {
    if (!validTags.has(t)) { console.error('Invalid pantry tag:', r.id, t); errors++; }
  });
});

console.log('Validation finished. Total errors:', errors);
