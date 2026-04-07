import fs from 'fs';
import path from 'path';

async function getImageUrl(pageUrl) {
    try {
        const res = await fetch(pageUrl);
        const html = await res.text();
        const rx = /<img[^>]+src="([^">]+(jpg|png|webp))"/gi;
        let match;
        while ((match = rx.exec(html)) !== null) {
            let src = match[1];
            if (!src.startsWith('http')) src = new URL(src, pageUrl).toString();
            // Filter out small logos
            if (!src.includes('logo') && !src.includes('icon') && !src.includes('header') && !src.includes('footer')) {
                // Return first valid big image
                // Basic heuristic: some images are better
                if (src.includes('product') || src.includes('upload') || src.toLowerCase().includes('hood') || src.toLowerCase().includes('cabinet')) {
                    return src;
                }
            }
        }
        // fallback
        const rx2 = /<img[^>]+src="([^">]+(jpg|png|webp))"/i;
        const fallback = rx2.exec(html);
        if (fallback) {
             let src = fallback[1];
             if (!src.startsWith('http')) src = new URL(src, pageUrl).toString();
             return src;
        }
    } catch(e) { }
    return null;
}

const targets = {
    'biosafety-cabinets': 'https://www.faster-air.com/products/biological-safety-cabinets/',
    'laminar-cabinets': 'https://www.faster-air.com/products/laminar-airflow-cabinets/',
    'fume-hoods': 'https://www.faster-air.com/products/chemical-fume-hoods/',
    'jsr-incubators': 'http://www.jsr.kr/eng/sub/product_list.html?code=24', // guessing code
    'jsr-chambers': 'http://www.jsr.kr/eng/sub/product_list.html?code=23',
    'jsr-waterbaths': 'http://www.jsr.kr/eng/sub/product_list.html?code=25',
    'copley-dissolution': 'https://www.copleyscientific.com/pharmaceutical-testing/tablet-dissolution-testing/',
    'copley-hardness': 'https://www.copleyscientific.com/pharmaceutical-testing/tablet-hardness-testing-breaking-force/',
    'copley-friability': 'https://www.copleyscientific.com/pharmaceutical-testing/tablet-friability-testing/',
    'copley-inhaler-ddu': 'https://www.copleyscientific.com/inhaler-testing/delivered-dose-uniformity/',
    'copley-inhaler-apsd': 'https://www.copleyscientific.com/inhaler-testing/aerodynamic-particle-size-distribution-apsd/'
};

async function execute() {
    for (const [key, url] of Object.entries(targets)) {
        console.log("Fetching for", key, "from", url);
        const img = await getImageUrl(url);
        console.log("  =>", img);
    }
}
execute();
