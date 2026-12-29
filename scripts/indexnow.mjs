// Tell Bing and other IndexNow search engines which pages to crawl.
// Run after a deploy:  node scripts/indexnow.mjs          (preview)
//                      node scripts/indexnow.mjs --send
// Google does not take part; use Search Console for Google.
const SITE = 'https://www.metlinkai.com';
const KEY = 'fd0296bf1a7e63d29ec387233ec85661';

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error('No URLs found in the sitemap.');

const keyFile = await fetch(`${SITE}/${KEY}.txt`);
const ready = keyFile.ok && (await keyFile.text()).trim() === KEY;
console.log(`${urlList.length} URLs in the sitemap. Key file on the live site: ${ready ? 'yes' : 'no'}`);

if (!process.argv.includes('--send')) {
  console.log('Preview only. Add --send to submit.');
} else if (!ready) {
  throw new Error('Deploy the key file first.');
} else {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
  });
  console.log('IndexNow answered', res.status, res.statusText);
}
