class MenuScene extends Phaser.Scene {
    constructor() {
        super("menuScene");
    }
    
    preload() {
        this.load.audio("bgm", "assets/PixelBay Background Music/serhii_kliets-spaceship-arcade-shooter-game-background-soundtrack-318508.mp3");
        
        //  Load the bitmap font
        this.load.bitmapFont("MinecraftFont", "assets/Fonts/MinecraftFont_0.png", "assets/Fonts/MinecraftFont.fnt");

    }

    create() {
        //  Timer to track inactivity
        this.startAttractTimer(30000);
        this.input.keyboard.on("keydown", this.resetAttractTimer, this);
        this.input.on("pointerdown", this.resetAttractTimer, this);

        //  Only create the music if it doesn't already exist
        if (!this.sound.get("bgm")) {
            this.bgm = this.sound.add("bgm", {
                loop: true,
                volume: 0.4
            });

            this.bgm.play();
        }

        const highScore = localStorage.getItem("highScore") || 0;
        const highScoreText = this.add.bitmapText(this.scale.width / 2, 300, "MinecraftFont", "High Score: " + highScore, 64).setOrigin(0.50);

        const titleText = this.add.bitmapText(this.scale.width / 2, 150, "MinecraftFont", "Space Shooter", 128).setOrigin(0.5);  //  Center
        titleText.setTint(0x00f5ff)
;
        const startText = this.add.bitmapText(this.scale.width / 2, 500, "MinecraftFont", "Play", 32).setOrigin(0.5);

        const leaderboardText = this.add.bitmapText(this.scale.width / 2, 370, "MinecraftFont", "Leaderboard", 32).setOrigin(0.5);
        
        
        leaderboardText.setInteractive();
        startText.setInteractive();

        startText.on("pointerdown", () => {
            this.scene.start("myScene");
        });
        leaderboardText.on("pointerdown", () => {
            this.scene.start("highScoreScene");
        });

        this.createUI();
    }

    //  CREATE FUNCTIONS
    startAttractTimer(delay) {
        this.attractDelay = delay;

        this.attractTimer = this.time.delayedCall(delay, () => {
            this.scene.start("attractScene");
        });
    }

    resetAttractTimer() {
        if(this.attractTimer) {
            this.attractTimer.remove(false);
        }

        this.startAttractTimer(this.attractDelay);
    }

    createUI() {
        const controlsText = this.add.bitmapText(
            10,
            this.scale.height - 10,
            "MinecraftFont",
            "Controls",
            32
        ).setOrigin(0, 1);

        const creditsText = this.add.bitmapText(
            this.scale.width - 10,
            this.scale.height - 10,
            "MinecraftFont",
            "Credits",
            32
        ).setOrigin(1, 1);

        controlsText.setInteractive();
        creditsText.setInteractive();

        controlsText.on("pointerdown", () => {
            this.scene.start("controlsScene");
        });

        creditsText.on("pointerdown", () => {
            this.scene.start("creditsScene");
        });
    }
}