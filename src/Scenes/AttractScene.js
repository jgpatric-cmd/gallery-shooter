class AttractScene extends Phaser.Scene {
    constructor() {
        super("attractScene");
    }

    create() {
        this.add.bitmapText(
            this.scale.width / 2,
            100,
            "MinecraftFont",
            "SPACE SHOOTER",
            64
        ).setOrigin(0.5).setTint(0x00f5ff);

        this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height - 100,
            "MinecraftFont",
            "Press Any Key",
            32
        ).setOrigin(0.5);

        //  Demo Text
        this.add.bitmapText(
            this.scale.width / 2,
            250,
            "MinecraftFont",
            "DEMO MODE",
            48
        ).setOrigin(0.5).setTint(0xff2e88);

        this.input.keyboard.once("keydown", () => {
            this.scene.start("menuScene");
        });

        this.input.once("pointerdown", () => {
            this.scene.start("menuScene");
        });
    }
}