import https from 'https';
import http from 'http';
import fs from 'fs';
import path from 'path';

function getHTML(url) {
    return new Promise((resolve, reject) => {
        const client = url.startsWith('https') ? https : http;
        client.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } }, res => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                return getHTML(res.headers.location.startsWith('http') ? res.headers.location : new URL(res.headers.location, url).toString()).then(resolve).catch(reject);
            }
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
}

function download(url, filename) {
    return new Promise((resolve, reject) => {
        const dest = path.join(process.cwd(), 'public', 'images', 'products', 'general-lab', filename);
        if(!url) return reject('No URL');
        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
            const file = fs.createWriteStream(dest);
            res.pipe(file);
            file.on('finish', () => file.close(() => resolve(dest)));
        }).on('error', reject);
    });
}

async function scrapeCopley() {
    const pages = {
        'copley-dissolution.jpg': 'https://www.copleyscientific.com/pharmaceutical-testing/tablet-dissolution-testing/',
        'copley-hardness.jpg': 'https://www.copleyscientific.com/pharmaceutical-testing/tablet-hardness-testing-breaking-force/',
        'copley-friability.jpg': 'https://www.copleyscientific.com/pharmaceutical-testing/tablet-friability-testing/',
        'copley-apsd.jpg': 'https://www.copleyscientific.com/inhaler-testing/aerodynamic-particle-size-distribution-apsd/'
    };

    for (const [file, url] of Object.entries(pages)) {
        try {
            const html = await getHTML(url);
            const rx = /<img[^>]+src="([^">]+(jpg|png|webp))"/gi;
            let match;
            let foundUrl = null;
            while ((match = rx.exec(html)) !== null) {
                const src = match[1];
                // Try to find the actual product image (not a flag or logo)
                if (src.includes('uploads') && !src.includes('flag') && !src.includes('logo') && !src.includes('angle_of_repose') && src.includes('1200x')) {
                    foundUrl = src;
                    break; 
                }
            }
            // if not found, just grab first upload image
            if (!foundUrl) {
                const rx2 = /<img[^>]+src="([^">]+uploads[^">]+(jpg|png|webp))"/i;
                const m2 = rx2.exec(html);
                if(m2 && !m2[1].includes('flag')) foundUrl = m2[1];
            }
            if (foundUrl) {
                if(!foundUrl.startsWith('http')) foundUrl = new URL(foundUrl, url).toString();
                console.log(`Copley found for ${file}: ${foundUrl}`);
                await download(foundUrl, file);
            } else {
                console.log(`Failed to find image in HTML for ${file}`);
            }
        } catch(e) { console.log(e.message); }
    }
}

async function scrapeJSR() {
    // JSR main page is www.jsr.kr/eng
    try {
        const html = await getHTML('https://www.jsr.kr/eng/');
        // Find their image urls manually maybe?
         const rx = /<img[^>]+src="([^">]+(jpg|png|webp))"/gi;
         let match;
         let urls = [];
         while ((match = rx.exec(html)) !== null) urls.push(match[1]);
         console.log("JSR Extracted images:", urls.filter(u=> u.includes('upload') || u.includes('product')).slice(0, 5));
    } catch(e) { console.log("JSR Error", e.message); }
}

async function run() {
    await scrapeCopley();
    await scrapeJSR();
}
run();
