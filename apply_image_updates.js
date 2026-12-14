const fs = require('fs');

const updates = {
  'sup-kentang-lobak-merah': 'images/sup_kentang_lobak.jpg',
  'sup-bendi-tomato-jernih': 'images/sup_bendi_tomato.jpg',
  'brokoli-tauhu-tumis-kicap': 'images/brokoli_tauhu_kicap.jpg',
  'sup-sayur-beku-bening': 'images/sup_sayur_campur.jpg',
  'kacang-panjang-lobak-tumis-putih': 'images/kacang_panjang_lobak.jpg',
  'telur-rebus-simpan-ais': 'images/telur_rebus_ais.jpg',
  'shakshuka-telur-tomato': 'images/shakshuka_tomato.jpg',
  'telur-kukus-sayur': 'images/telur_kukus_sayur.jpg'
};

let content = fs.readFileSync('app.js', 'utf8');

for (const [id, imgPath] of Object.entries(updates)) {
  const needle = `"id": "${id}"`;
  const idPos = content.indexOf(needle);
  if (idPos === -1) {
    console.error('NOT FOUND:', id);
    continue;
  }
  const chunk = content.substring(idPos, idPos + 500);
  const replacedChunk = chunk.replace('"image": ""', `"image": "${imgPath}"`);
  if (chunk === replacedChunk) {
    console.error('FAILED TO REPLACE IMAGE FOR:', id);
  } else {
    content = content.substring(0, idPos) + replacedChunk + content.substring(idPos + 500);
    console.log('Successfully updated image for:', id, '->', imgPath);
  }
}

fs.writeFileSync('app.js', content, 'utf8');
console.log('Done writing app.js');
