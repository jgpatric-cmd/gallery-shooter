class ControlsScene extends Phaser.Scene {
    constructor() {
        super("controlsScene");
    }

    create() {
        const title = this.add.bitmapText(
            this.scale.width / 2,
            100,
            "MinecraftFont",
            "CONTROLS",
            64
        ).setOrigin(0.5).setTint(0x00f5ff);

        this.add.bitmapText(
            this.scale.width / 2,
            220,
            "MinecraftFont",
            "A / D - Move Left and Right",
            32
        ).setOrigin(0.5);

        this.add.bitmapText(
            this.scale.width / 2,
            280,
            "MinecraftFont",
            "W / S - Move Up and Down",
            32
        ).setOrigin(0.5);

        this.add.bitmapText(
            this.scale.width / 2,
            340,
            "MinecraftFont",
            "SPACE - Shoot",
            32
        ).setOrigin(0.5);

        const backText = this.add.bitmapText (
            this.scale.width / 2,
            500,
            "MinecraftFont",
            "BACK",
            32
        ).setOrigin(0.5).setTint(0xff2e88);

        backText.setInteractive();
        
        backText.on("pointerdown", () => {
            this.scene.start("menuScene");
        });
    }
}