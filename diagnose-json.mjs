import { readFileSync, writeFileSync } from 'fs';

// Diagnose: show what's around the bad position in current state
const file = 'src/frontend/public/content/educazione-civica.json';
const raw = readFileSync(file, 'utf8');

console.log('File size:', raw.length);
console.log('First 20 bytes hex of summary context (around position 2200-2230):');
const around = raw.substring(2195, 2235);
for (let i = 0; i < around.length; i++) {
  process.stdout.write(around.charCodeAt(i).toString(16).padStart(2,'0') + ' ');
}
console.log();
console.log('As string:', JSON.stringify(around));
