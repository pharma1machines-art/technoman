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
    console.log("Fine Filters:");
    let html = await fetchHTML('https://www.mikropor.com/en/atmospheric-air-filtration/fine-filters/');
    let rx = /https:\/\/[^"'\s]+\.(jpg|jpeg|png|webp|gif)/gi;
    let match;
    let urls = new Set();
    while ((match = rx.exec(html)) !== null) {
        if (!urls.has(match[0])) { console.log(match[0]); urls.add(match[0]); }
    }
    
    console.log("HEPA Boxes (BIBO):");
    html = await fetchHTML('https://www.mikropor.com/en/atmospheric-air-filtration/hepa-boxes/');
    while ((match = rx.exec(html)) !== null) {
        if (!urls.has(match[0])) { console.log(match[0]); urls.add(match[0]); }
    }
}
scrape();
