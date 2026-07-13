import Phaser from 'phaser';
import { JUNK_COLORS, MASCOT, JunkKind } from '../../../lib/doodle-art';

// 이 유틸리티는 기존 Doodle-art 렌더링 스타일을 완전히 재현하기보다는,
// Phaser에서 Arcade Physics와 함께 쉽게 사용할 수 있도록
// 기본적인 도형과 색상을 활용해 텍스처를 동적으로 생성합니다.
// 향후 실제 에셋(png 등)으로 교체하기 전까지 사용되는 플레이스홀더 성격입니다.

export function generateTextures(scene: Phaser.Scene) {
  generateMascotTexture(scene);
  generateJunkTextures(scene);
}

function generateMascotTexture(scene: Phaser.Scene) {
  const graphics = scene.add.graphics();
  const r = 26; // radius equivalent

  // body
  graphics.fillStyle(Phaser.Display.Color.HexStringToColor(MASCOT.body).color, 1);
  graphics.fillCircle(r + 5, r + 5, r);

  // eyes
  graphics.fillStyle(Phaser.Display.Color.HexStringToColor(MASCOT.eye).color, 1);
  graphics.fillEllipse(r - 5, r - 5, 8, 12);
  graphics.fillEllipse(r + 15, r - 5, 8, 12);

  // pupils
  graphics.fillStyle(Phaser.Display.Color.HexStringToColor(MASCOT.ink).color, 1);
  graphics.fillCircle(r - 5, r - 5, 3);
  graphics.fillCircle(r + 15, r - 5, 3);

  // mouth
  graphics.lineStyle(3, Phaser.Display.Color.HexStringToColor(MASCOT.ink).color, 1);
  graphics.beginPath();
  graphics.arc(r + 5, r + 12, 10, Phaser.Math.DegToRad(20), Phaser.Math.DegToRad(160), false);
  graphics.strokePath();

  graphics.generateTexture('mascot', r * 2 + 10, r * 2 + 10);
  graphics.destroy();
}

function generateJunkTextures(scene: Phaser.Scene) {
  const kinds: JunkKind[] = ["satellite", "bolt", "can", "spring", "star", "hazard"];

  kinds.forEach(kind => {
    const graphics = scene.add.graphics();
    const c = Phaser.Display.Color.HexStringToColor(JUNK_COLORS[kind]).color;
    const s = 20; // base size

    graphics.fillStyle(c, 1);
    graphics.lineStyle(2, 0xffffff, 1);

    switch(kind) {
      case "satellite":
        graphics.fillRect(5, 10, s, s);
        graphics.fillStyle(0xffd166, 1);
        graphics.fillRect(0, 15, 5, 10);
        graphics.fillRect(5+s, 15, 5, 10);
        break;
      case "bolt":
        graphics.fillCircle(s, s, s-5);
        graphics.fillStyle(0x000000, 0.5);
        graphics.fillCircle(s, s, s-10);
        break;
      case "can":
        graphics.fillRoundedRect(5, 5, s-5, s+10, 4);
        break;
      case "spring":
        graphics.strokeRect(5, 5, s-5, s+5);
        graphics.beginPath();
        graphics.moveTo(5, 10); graphics.lineTo(s, 15);
        graphics.moveTo(5, 15); graphics.lineTo(s, 20);
        graphics.strokePath();
        break;
      case "star":
        // simple 5-point star approximation (circle for physics)
        graphics.fillStyle(c, 1);
        graphics.fillCircle(s, s, s-2);
        break;
      case "hazard":
        graphics.fillStyle(c, 1);
        graphics.fillCircle(s, s, s-2);
        graphics.lineStyle(2, 0x000000, 1);
        graphics.beginPath();
        graphics.moveTo(s-5, s-5); graphics.lineTo(s+5, s+5);
        graphics.moveTo(s-5, s+5); graphics.lineTo(s+5, s-5);
        graphics.strokePath();
        break;
    }

    graphics.generateTexture(`junk_${kind}`, s*2, s*2);
    graphics.destroy();
  });
}
