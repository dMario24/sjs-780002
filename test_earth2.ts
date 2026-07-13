import fs from 'fs';
const doodleArt = fs.readFileSync('app/lib/doodle-art.ts', 'utf-8');
const drawBackdropContent = doodleArt.substring(doodleArt.indexOf('export function drawBackdrop'), doodleArt.indexOf('// ---------------------------------------------------------------- debris'));
if (drawBackdropContent.includes('drawRealisticEarth')) {
  console.log('drawRealisticEarth is called inside drawBackdrop');
} else {
  console.log('drawRealisticEarth is NOT called inside drawBackdrop');
}
