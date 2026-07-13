import fs from 'fs';
const doodleArt = fs.readFileSync('app/lib/doodle-art.ts', 'utf-8');
if (doodleArt.includes('sleeping moon')) {
  console.log('Sleeping moon still present');
} else {
  console.log('Sleeping moon removed successfully');
}
