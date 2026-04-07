import https from 'https';

function fetchHTML(url) {
    return new Promise((resolve, reject) => {
        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                let location = res.headers.location;
                if (!location.startsWith('http')) location = new URL(location, url).toString();
                return fetchHTML(location).then(resolve).catch(reject);
            }
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
}

function extractImages(html, domain) {
    const rx = /<img[^>]+src="([^">]+(jpg|jpeg|png|webp))"/gi;
    let match;
    let urls = new Set();
    while ((match = rx.exec(html)) !== null) {
        let src = match[1];
        if (!src.startsWith('http')) src = new URL(src, domain).toString();
        urls.add(src);
    }
    return urls;
}

function extractLinks(html, domain) {
    const rx = /<a[^>]+href="([^">]+)"/gi;
    let match;
    let urls = new Set();
    while ((match = rx.exec(html)) !== null) {
        let href = match[1];
        if (!href.startsWith('http') && !href.startsWith('javascript') && !href.startsWith('#')) {
            href = new URL(href, domain).toString();
        }
        if (href.startsWith('http')) urls.add(href);
    }
    return urls;
}

async function scrape() {
    console.log("== FASTER AIR ==");
    try {
        const fh = await fetchHTML('https://www.faster-air.com/en');
        const links = extractLinks(fh, 'https://www.faster-air.com');
        links.forEach(l => {
            if (l.includes('product') || l.includes('cabinets') || l.includes('hoods')) console.log("Link:", l);
        });
    } catch(e) { console.error("Faster Error", e); }
    
    console.log("== JSR ==");
    try {
        const jh = await fetchHTML('http://www.jsr.kr/eng/index.html');
        extractLinks(jh, 'http://www.jsr.kr/eng/').forEach(l => {
            if (l.toLowerCase().includes('product') || l.includes('view')) console.log("Link:", l);
        });
    } catch(e) { console.error("JSR Error", e); }
    
    console.log("== COPLEY ==");
    try {
        const ch = await fetchHTML('https://www.copleyscientific.com/');
        extractLinks(ch, 'https://www.copleyscientific.com/').forEach(l => {
            if (l.includes('product') || l.includes('inhaler') || l.includes('pharmaceutical')) console.log("Link:", l);
        });
    } catch(e) { console.error("Copley Error", e); }
}
scrape();
