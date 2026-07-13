import fs from 'fs';
const joopsGame = fs.readFileSync('app/play/joops-game.tsx', 'utf-8');
if (joopsGame.includes('drawOrbitMinimap')) {
  console.log('drawOrbitMinimap is called in joops-game');
} else {
  console.log('drawOrbitMinimap is NOT called in joops-game');
}
