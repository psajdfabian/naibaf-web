// Po objavi: `node indexnow.js` sporoči vse strani iz sitemap.xml Bingu, Yandexu ... (IndexNow).
const fs = require('fs'); const https = require('https');
// ključ je datoteka <ključ>.txt v korenu (ustvari jo build.js iz NASTAVITVE.indexnow)
const host = 'naibafweb.com', key = fs.readdirSync('.').find((f) => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, 32);
const urlList = [...fs.readFileSync('sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const body = JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList });
const req = https.request({ hostname: 'api.indexnow.org', path: '/indexnow', method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(body) } }, (r) => { console.log('IndexNow:', r.statusCode, '(' + urlList.length + ' strani)'); r.resume(); });
req.on('error', (e) => console.log('IndexNow napaka:', e.message)); req.end(body);
