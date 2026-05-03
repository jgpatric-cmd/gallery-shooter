class CreditsScene extends Phaser.Scene {
    constructor() {
        super("creditsScene");
    }

    create() {   
        this.add.bitmapText(
            this.scale.width / 2,
            100,
            "MinecraftFont",
            "CREDITS",
            64
        ).setOrigin(0.5).setTint(0x00f5ff);

        this.add.bitmapText(
            this.scale.width / 2,
            220,
            "MinecraftFont",
            "Created by Jefferson Patricio",
            32
        ).setOrigin(0.5);

        this.add.bitmapText(
            this.scale.width / 2,
            290, 
            "MinecraftFont",
            "Made with Phaser",
            32
        ).setOrigin(0.5);

        this.add.bitmapText(
            this.scale.width / 2,
            360,
            "MinecraftFont",
            "Assets: Off-the-shelf game assets from Kenny and Pixelbay",
            28
        ).setOrigin(0.5).setTint(0xff2e88);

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