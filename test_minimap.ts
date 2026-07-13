import fs from 'fs';
const doodleArt = fs.readFileSync('app/lib/doodle-art.ts', 'utf-8');
if (doodleArt.includes('drawOrbitMinimap')) {
  console.log('drawOrbitMinimap present');
} else {
  console.log('drawOrbitMinimap missing');
}
