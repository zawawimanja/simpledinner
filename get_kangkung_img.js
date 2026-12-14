const https = require('https');
const fs = require('fs');

function fetchPage(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      if (res.statusCode === 301 || res.statusCode === 302) return fetchPage(res.headers.location).then(resolve).catch(reject);
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function download(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      if (res.statusCode === 301 || res.statusCode === 302) return download(res.headers.location, dest).then(resolve).catch(reject);
      const f = fs.createWriteStream(dest);
      res.pipe(f);
      f.on('finish', () => resolve(fs.statSync(dest).size));
    }).on('error', reject);
  });
}

async function run() {
  const pageHtml = await fetchPage('https://unsplash.com/s/photos/stir-fry-vegetables');
  const matches = [...pageHtml.matchAll(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+/g)].map(m => m[0]);
  console.log('Found photo matches:', matches.length);
  if (matches.length > 0) {
    const target = matches[0] + '?w=800&auto=format&fit=crop&q=80';
    console.log('Downloading:', target);
    const size = await download(target, 'images/tumis_kangkung.jpg');
    console.log('Saved images/tumis_kangkung.jpg size:', size);
  }
}

run().catch(console.error);
