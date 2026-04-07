import https from 'https';

function fetchHTML(url) {
    return new Promise((resolve, reject) => {
        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                return fetchHTML(res.headers.location).then(resolve).catch(reject);
            }
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
}

async function scrape() {
    const html = await fetchHTML('https://www.mikropor.com/en/atmospheric-air-filtration/epa-hepa-and-ulpa-filters/');
    const rx = /https:\/\/[^"'\s]+\.(jpg|jpeg|png|webp|gif)/gi;
    let match;
    let urls = new Set();
    while ((match = rx.exec(html)) !== null) {
        urls.add(match[0]);
    }
    for (const u of urls) console.log(u);
}
scrape();
