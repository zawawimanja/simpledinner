const fs = require('fs');
const vm = require('vm');

const code = fs.readFileSync('app.js', 'utf8');
const match = code.match(/const RECIPES = (\[[\s\S]*?\]);\s*const HEALTH_METRICS/);
const recipes = vm.runInNewContext(match[1]);

const targets = [
  "sup-kentang-lobak-merah",
  "sup-bendi-tomato-jernih",
  "brokoli-tauhu-tumis-kicap",
  "sup-sayur-beku-bening",
  "kacang-panjang-lobak-tumis-putih",
  "telur-rebus-simpan-ais",
  "shakshuka-telur-tomato",
  "telur-kukus-sayur"
];

for (const t of targets) {
  const r = recipes.find(x => x.id === t);
  if (r) {
    console.log(`=== ${r.id} ===`);
    console.log(`Name: ${r.name}`);
    console.log(`Desc: ${r.desc}`);
    console.log(`Vibe: ${r.vibe}`);
    console.log(`Ingredients:`, r.ingredients);
  }
}
