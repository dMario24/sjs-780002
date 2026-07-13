import fs from 'fs';
const doodleArt = fs.readFileSync('app/lib/doodle-art.ts', 'utf-8');
if (doodleArt.includes('drawRealisticEarth')) {
  console.log('drawRealisticEarth present');
} else {
  console.log('drawRealisticEarth missing');
}
