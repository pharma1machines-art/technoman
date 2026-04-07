const fs = require('fs');

const files = [
  'src/app/solutions/checkweighing-inspection/page.tsx',
  'src/app/solutions/specialized-analytical-instruments/page.tsx'
];

files.forEach(f => {
  let c = fs.readFileSync(f, 'utf8');
  
  // Hero section replacements
  c = c.replace(/bg-orange-600\/10/g, 'bg-accent-600/10')
     .replace(/bg-fuchsia-600\/10/g, 'bg-accent-600/10')
     .replace(/bg-yellow-500\/15/g, 'bg-blue-500/15')
     .replace(/bg-pink-500\/15/g, 'bg-blue-500/15')
     .replace(/bg-orange-500\/15/g, 'bg-emerald-500/15')
     .replace(/bg-violet-500\/15/g, 'bg-emerald-500/15');
     
  c = c.replace(/bg-orange-400 opacity-75/g, 'bg-accent-400 opacity-75')
     .replace(/bg-fuchsia-400 opacity-75/g, 'bg-accent-400 opacity-75');
     
  c = c.replace(/bg-orange-500"/g, 'bg-accent-500"')
     .replace(/bg-fuchsia-500"/g, 'bg-accent-500"');
     
  c = c.replace(/from-orange-400 to-yellow-500 bg-clip-text/g, 'from-accent-300 to-accent-500 bg-clip-text')
     .replace(/from-fuchsia-400 to-pink-500 bg-clip-text/g, 'from-accent-300 to-accent-500 bg-clip-text');
     
  c = c.replace(/border-orange-500\/30 bg-orange-500\/10/g, 'border-accent-500/30 bg-accent-500/10')
     .replace(/border-fuchsia-500\/30 bg-fuchsia-500\/10/g, 'border-accent-500/30 bg-accent-500/10')
     .replace(/text-orange-600 dark:text-orange-400/g, 'text-accent-600 dark:text-accent-400')
     .replace(/text-fuchsia-600 dark:text-fuchsia-400/g, 'text-accent-600 dark:text-accent-400')
     .replace(/bg-orange-500 animate-pulse/g, 'bg-accent-500 animate-pulse')
     .replace(/bg-fuchsia-500 animate-pulse/g, 'bg-accent-500 animate-pulse');

  // Related services
  c = c.replace(/bg-orange-600\/20/g, 'bg-accent-600/20')
     .replace(/bg-fuchsia-600\/20/g, 'bg-accent-600/20')
     .replace(/via-orange-500\/60/g, 'via-accent-500/60')
     .replace(/via-fuchsia-500\/60/g, 'via-accent-500/60')
     .replace(/from-orange-600 to-orange-400/g, 'from-accent-600 to-accent-400')
     .replace(/from-fuchsia-600 to-accent-400/g, 'from-accent-600 to-accent-400')
     .replace(/shadow-orange-500\/30/g, 'shadow-accent-500/30')
     .replace(/shadow-fuchsia-500\/30/g, 'shadow-accent-500/30')
     .replace(/text-orange-400/g, 'text-accent-400')
     .replace(/text-fuchsia-400/g, 'text-accent-400')
     .replace(/border-orange-500\/20/g, 'border-accent-500/20')
     .replace(/border-fuchsia-500\/20/g, 'border-accent-500/20');
     
  c = c.replace(/from-orange-600\/30 to-orange-400\/20/g, 'from-accent-600/30 to-accent-400/20')
     .replace(/from-fuchsia-600\/30 to-accent-400\/20/g, 'from-accent-600/30 to-accent-400/20')
     .replace(/from-orange-600\/50 group-hover\/item:to-orange-400\/40/g, 'from-accent-600/50 group-hover/item:to-accent-400/40')
     .replace(/from-fuchsia-600\/50 group-hover\/item:to-accent-400\/40/g, 'from-accent-600/50 group-hover/item:to-accent-400/40');
     
  c = c.replace(/from-fuchsia-600 to-fuchsia-400/g, 'from-accent-600 to-accent-400')
     .replace(/from-fuchsia-600\/30 to-fuchsia-400\/20/g, 'from-accent-600/30 to-accent-400/20')
     .replace(/from-fuchsia-600\/50 group-hover\/item:to-fuchsia-400\/40/g, 'from-accent-600/50 group-hover/item:to-accent-400/40')
  
  // Typical Applications map to blue-600 -> cyan-500
  c = c.replace(/bg-yellow-600\/15/g, 'bg-blue-600/15')
     .replace(/bg-pink-600\/15/g, 'bg-blue-600/15')
     .replace(/via-yellow-500\/60/g, 'via-blue-500/60')
     .replace(/via-pink-500\/60/g, 'via-blue-500/60')
     .replace(/from-yellow-600 to-lime-500/g, 'from-blue-600 to-cyan-500')
     .replace(/from-pink-600 to-violet-500/g, 'from-blue-600 to-cyan-500')
     .replace(/shadow-yellow-500\/30/g, 'shadow-blue-500/30')
     .replace(/shadow-pink-500\/30/g, 'shadow-blue-500/30')
     .replace(/text-yellow-400/g, 'text-blue-400')
     .replace(/text-pink-400/g, 'text-blue-400')
     .replace(/border-yellow-500\/20/g, 'border-blue-500/20')
     .replace(/border-pink-500\/20/g, 'border-blue-500/20')
     .replace(/text-yellow-300/g, 'text-blue-300')
     .replace(/text-pink-300/g, 'text-blue-300')
     .replace(/bg-yellow-500\/10/g, 'bg-blue-500/10')
     .replace(/bg-pink-500\/10/g, 'bg-blue-500/10');
     
  c = c.replace(/from-yellow-600\/30 to-lime-500\/20/g, 'from-blue-600/30 to-cyan-500/20')
     .replace(/from-pink-600\/30 to-violet-500\/20/g, 'from-blue-600/30 to-cyan-500/20')
     .replace(/from-yellow-600\/50 group-hover\/item:to-lime-500\/40/g, 'from-blue-600/50 group-hover/item:to-cyan-500/40')
     .replace(/from-pink-600\/50 group-hover\/item:to-violet-500\/40/g, 'from-blue-600/50 group-hover/item:to-cyan-500/40');
     
  // CTA Section
  c = c.replace(/from-orange-600\/20/g, 'from-accent-600/20')
     .replace(/from-fuchsia-600\/20/g, 'from-accent-600/20')
     .replace(/from-yellow-600\/20/g, 'from-primary-600/20')
     .replace(/from-pink-600\/20/g, 'from-primary-600/20')
     .replace(/bg-orange-500\/10 blur-\[100px\]/g, 'bg-accent-500/10 blur-[100px]')
     .replace(/bg-fuchsia-500\/10 blur-\[100px\]/g, 'bg-accent-500/10 blur-[100px]')
     .replace(/bg-orange-400 animate-pulse/g, 'bg-accent-400 animate-pulse')
     .replace(/bg-fuchsia-400 animate-pulse/g, 'bg-accent-400 animate-pulse')
     .replace(/from-orange-300 to-yellow-500/g, 'from-accent-300 to-accent-500')
     .replace(/from-fuchsia-300 to-pink-500/g, 'from-accent-300 to-accent-500')
     .replace(/from-orange-500 to-yellow-500/g, 'from-accent-500 to-accent-600')
     .replace(/from-fuchsia-500 to-pink-500/g, 'from-accent-500 to-accent-600');

  fs.writeFileSync(f, c);
});
