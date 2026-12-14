const https = require('https');
const fs = require('fs');

function fetchHtml(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function downloadImage(imgUrl, destPath) {
  return new Promise((resolve, reject) => {
    https.get(imgUrl, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return downloadImage(res.headers.location, destPath).then(resolve).catch(reject);
      }
      const file = fs.createWriteStream(destPath);
      res.pipe(file);
      file.on('finish', () => {
        file.close(() => {
          console.log(`Saved ${destPath}: ${fs.statSync(destPath).size} bytes`);
          resolve();
        });
      });
    }).on('error', reject);
  });
}

async function main() {
  // Test direct download for shakshuka
  const shakshukaUrl = 'https://images.unsplash.com/photo-1695960682129-d35477676196?w=1000&auto=format&fit=crop&q=80';
  await downloadImage(shakshukaUrl, 'images/shakshuka_tomato.jpg');

  // Test direct download for boiled eggs
  const eggsUrl = 'https://images.unsplash.com/photo-1635439811833-777cd1135214?w=1000&auto=format&fit=crop&q=80';
  await downloadImage(eggsUrl, 'images/telur_rebus_ais.jpg');

  // Test direct download for vegetable soup
  const soupUrl = 'https://images.unsplash.com/photo-1652088079703-38f4a8d6b981?w=1000&auto=format&fit=crop&q=80';
  await downloadImage(soupUrl, 'images/sup_sayur_campur.jpg');
}

main().catch(console.error);
