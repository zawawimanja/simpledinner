const https = require('https');
const fs = require('fs');

function downloadImage(imgUrl, destPath) {
  return new Promise((resolve, reject) => {
    https.get(imgUrl, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return downloadImage(res.headers.location, destPath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Status ${res.statusCode} for ${imgUrl}`));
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
  // 1. Stir fried green beans
  const greenBeansUrl = 'https://images.unsplash.com/photo-1726729279950-224b83ae7a75?w=1000&auto=format&fit=crop&q=80';
  await downloadImage(greenBeansUrl, 'images/kacang_panjang_lobak.jpg');

  // 2. Steamed egg custard
  try {
    const steamedEggUrl = 'https://images.unsplash.com/photo-1770966666356-3f022a79b8ea?w=1000&auto=format&fit=crop&q=80';
    await downloadImage(steamedEggUrl, 'images/telur_kukus_sayur.jpg');
  } catch (err) {
    console.log('Trying alternative for steamed egg:', err.message);
  }
}

main().catch(console.error);
