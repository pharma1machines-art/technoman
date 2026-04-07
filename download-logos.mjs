import fs from 'fs';
import path from 'path';
import https from 'https';

const partners = [
  { name: 'Lighthouse', domain: 'golighthouse.com' },
  { name: 'Phenomenex', domain: 'phenomenex.com' },
  { name: 'IRIS Technology', domain: 'iris-eng.com' },
  { name: 'Charles River', domain: 'criver.com' },
  { name: 'CDR FOODLAB', domain: 'cdrfoodlab.com' },
  { name: 'Gonotec', domain: 'osmometers.com' },
  { name: 'TempSen', domain: 'tempsen.com' },
  { name: 'Copley Scientific', domain: 'copleyscientific.com' },
  { name: 'JSR Research', domain: 'jsr.kr' },
  { name: 'Toray Engineering', domain: 'toray-eng.com' },
  { name: 'NEMESIS srl', domain: 'nemesis.it' },
  { name: 'BIOBASE', domain: 'biobase.cc' },
  { name: 'Faster', domain: 'faster-air.com' },
  { name: 'CHEMISAFE', domain: 'chemisafe.it' },
  { name: 'SYMPATEC', domain: 'sympatec.com' },
  { name: 'MARK-10', domain: 'mark-10.com' }
];

const downloadLogo = (domain, filename) => {
  return new Promise((resolve) => {
    const url = `https://logo.clearbit.com/${domain}?size=120`;
    https.get(url, (res) => {
      if (res.statusCode === 200) {
        const fileStream = fs.createWriteStream(filename);
        res.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          console.log(`✅ Downloaded: ${domain}`);
          resolve(true);
        });
      } else {
        console.log(`❌ Failed: ${domain} (Status: ${res.statusCode})`);
        resolve(false);
      }
    }).on('error', (err) => {
      console.log(`❌ Error: ${domain} (${err.message})`);
      resolve(false);
    });
  });
};

(async () => {
  const logosDir = path.join(process.cwd(), 'public', 'logos');
  if (!fs.existsSync(logosDir)) {
    fs.mkdirSync(logosDir, { recursive: true });
  }

  for (const p of partners) {
    const safeName = p.name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
    const filename = path.join(logosDir, `${safeName}.png`);
    await downloadLogo(p.domain, filename);
  }
})();
