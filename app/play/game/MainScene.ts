import Phaser from 'phaser';
import { Scene } from 'phaser';
import { generateTextures } from './textures/GraphicsGenerator';
import { JunkKind } from '../../lib/doodle-art';

export default class MainScene extends Scene {
  private player!: Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
  private junkGroup!: Phaser.Physics.Arcade.Group;
  private spawnTimer: number = 0;
  private uiText!: Phaser.GameObjects.Text;

  public score: number = 0;
  public lives: number = 3;

  constructor() {
    super('MainScene');
  }

  preload() {
    // Assets are generated in create
  }

  create() {
    generateTextures(this);

    // Setup player
    this.player = this.physics.add.image(this.scale.width / 2, this.scale.height - 100, 'mascot');
    this.player.setCollideWorldBounds(true);
    this.player.setCircle(20, 10, 10); // Adjust based on texture size

    // Setup Junk Group
    this.junkGroup = this.physics.add.group();

    // Collisions
    this.physics.add.overlap(this.player, this.junkGroup, this.handleEatJunk, undefined, this);

    // Input pointer move (touch/mouse)
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      this.physics.moveToObject(this.player, pointer, 400); // 400 is speed
    });

    // Stop moving when pointer is up
    this.input.on('pointerup', () => {
      this.player.setVelocity(0, 0);
    });

    // UI
    this.uiText = this.add.text(20, 20, this.getUIText(), {
      fontSize: '24px',
      color: '#ffffff',
      fontFamily: '"Gaegu", "Comic Sans MS", "Chalkboard SE", cursive'
    });
    this.uiText.setDepth(10);
  }

  update(time: number, delta: number) {
    if (this.lives <= 0) return; // Game over state (can be expanded later)

    // Stop player if it reaches the pointer
    if (this.input.activePointer.isDown) {
      const distance = Phaser.Math.Distance.BetweenPoints(this.player, this.input.activePointer);
      if (distance < 10) {
        this.player.setVelocity(0, 0);
      }
    }

    // Spawn Junk
    this.spawnTimer += delta;
    if (this.spawnTimer > 1500) { // Spawn every 1.5s
      this.spawnJunk();
      this.spawnTimer = 0;
    }

    // Clean up off-screen junk
    this.junkGroup.getChildren().forEach((child) => {
      const junk = child as Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
      if (junk.y > this.scale.height + 50) {
        junk.destroy();
      }
    });
  }

  private spawnJunk() {
    const kinds: JunkKind[] = ["satellite", "bolt", "can", "spring", "star", "hazard"];

    // Random kind (weights can be adjusted like in original)
    // Star and hazard are rarer
    let kind: JunkKind;
    const r = Math.random();
    if (r < 0.1) kind = "star";
    else if (r < 0.25) kind = "hazard";
    else kind = kinds[Math.floor(Math.random() * 4)]; // satellite, bolt, can, spring

    const x = Phaser.Math.Between(50, this.scale.width - 50);
    const y = -50;

    const junk = this.junkGroup.create(x, y, `junk_${kind}`) as Phaser.Types.Physics.Arcade.ImageWithDynamicBody;

    // Physics properties
    junk.setVelocityY(Phaser.Math.Between(100, 250)); // Falling speed
    junk.setAngularVelocity(Phaser.Math.Between(-100, 100)); // Spinning

    // Swaying motion could be added here by applying forces, but straight fall with spin is a good physics start

    // Store kind data on the object for collision handling
    junk.setData('kind', kind);

    // Adjust hitboxes
    junk.setCircle(15, 5, 5);
  }

  private handleEatJunk(
    playerObj: Phaser.Types.Physics.Arcade.GameObjectWithBody | Phaser.Physics.Arcade.Body | Phaser.Physics.Arcade.StaticBody | Phaser.Tilemaps.Tile,
    junkObj: Phaser.Types.Physics.Arcade.GameObjectWithBody | Phaser.Physics.Arcade.Body | Phaser.Physics.Arcade.StaticBody | Phaser.Tilemaps.Tile
  ) {
    const player = playerObj as Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
    const junk = junkObj as Phaser.Types.Physics.Arcade.ImageWithDynamicBody;
    const kind = junk.getData('kind') as JunkKind;

    junk.destroy();

    if (kind === "hazard") {
      this.lives -= 1;
      // Screen shake effect for damage
      this.cameras.main.shake(200, 0.01);

      // Visual feedback
      this.showFloatingText(player.body.x, player.body.y, "아야!", "#ff8080");

      if (this.lives <= 0) {
        this.gameOver();
      }
    } else {
      // Edible
      const points = kind === "star" ? 40 : 10;
      this.score += points;

      const eatWords = ["냠!", "쩝쩝", "꿀꺽!", "냠냠", "암냠!"];
      const word = eatWords[Math.floor(Math.random() * eatWords.length)];
      this.showFloatingText(player.body.x, player.body.y, word, "#7ee8b2");

      // Slight scale pop effect for eating
      this.tweens.add({
        targets: this.player,
        scaleX: 1.2,
        scaleY: 1.2,
        duration: 100,
        yoyo: true,
      });
    }

    this.uiText.setText(this.getUIText());
  }

  private showFloatingText(x: number, y: number, text: string, color: string) {
    const floatText = this.add.text(x, y - 20, text, {
      fontSize: '20px',
      color: color,
      fontFamily: '"Gaegu", "Comic Sans MS", "Chalkboard SE", cursive',
      stroke: '#141838',
      strokeThickness: 4
    });

    this.tweens.add({
      targets: floatText,
      y: y - 60,
      alpha: 0,
      duration: 1000,
      onComplete: () => floatText.destroy()
    });
  }

  private getUIText(): string {
    return `Score: ${this.score}   Lives: ${this.lives}`;
  }

  private gameOver() {
    this.physics.pause();
    this.player.setTint(0xff0000);

    const goText = this.add.text(this.scale.width / 2, this.scale.height / 2, 'GAME OVER', {
      fontSize: '48px',
      color: '#ff8080',
      fontStyle: 'bold',
      fontFamily: '"Gaegu", "Comic Sans MS", "Chalkboard SE", cursive'
    });
    goText.setOrigin(0.5);

    // Communicate back to React if needed, but for now just show text
    this.time.delayedCall(2000, () => {
      // Restart scene
      this.score = 0;
      this.lives = 3;
      this.scene.restart();
    });
  }
}
