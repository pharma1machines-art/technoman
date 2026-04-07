import http from 'http';
import https from 'https';

function fetchHTML(url) {
    return new Promise((resolve, reject) => {
        const client = url.startsWith('https') ? https : http;
        client.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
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
    const rx = /<img[^>]+src="([^">]+(jpg|jpeg|png|webp|gif))"[^>]*>/gi;
    let match;
    const items = [];
    while ((match = rx.exec(html)) !== null) {
        let src = match[1];
        if (!src.startsWith('http')) src = new URL(src, domain).toString();
        items.push(src);
    }
    return items;
}

async function scrape() {
    // JSR images
    try {
        const jsrChambers = await fetchHTML('http://www.jsr.kr/eng/sub/product_list.html?code=23');
        console.log("-- JSR Chambers --");
        extractImages(jsrChambers, 'http://www.jsr.kr/eng/').filter(x => x.includes('upload')).slice(0,2).forEach(x => console.log(x));

        const jsrBaths = await fetchHTML('http://www.jsr.kr/eng/sub/product_list.html?code=25');
        console.log("-- JSR Baths --");
        extractImages(jsrBaths, 'http://www.jsr.kr/eng/').filter(x => x.includes('upload')).slice(0,2).forEach(x => console.log(x));
    } catch(e) {}

    // Copley images
    try {
        const cop = await fetchHTML('https://www.copleyscientific.com/inhaler-testing/');
        console.log("-- Copley Inhalers --");
        extractImages(cop, 'https://www.copleyscientific.com/').filter(x => x.includes('uploads')).slice(0,5).forEach(x => console.log(x));
    } catch(e) {}
}
scrape();
