class GameOverScene extends Phaser.Scene {
    constructor() {
        super("gameOverScene");
    }

    preload() {
        //  Load the bitmap font
        this.load.bitmapFont("MinecraftFont", "assets/Fonts/MinecraftFont_0.png", "assets/Fonts/MinecraftFont.fnt");
    }

    create(data) {
        //  Timer to track inactivity
        this.startAttractTimer(15000);
        this.input.keyboard.on("keydown", this.resetAttractTimer, this);
        this.input.on("pointerdown", this.resetAttractTimer, this);

        //  Scores
        const highScore = localStorage.getItem("highScore") || 0;

        //  Highscore text
        const highScoreText = this.add.bitmapText(this.scale.width / 2, 300, "MinecraftFont", "High Score: " + highScore, 64).setOrigin(0.5);

        //  YOU LOSE text
        const lostText  = this.add.bitmapText(this.scale.width / 2, 150, "MinecraftFont", "YOU LOSE!", 128).setOrigin(0.5);
        lostText.setTint(0xff0000);

        //  Score text
        const scoreText = this.add.bitmapText(this.scale.width / 2, 380, "MinecraftFont", "Your Score: " + data.score, 64).setOrigin(0.5);

        //  Play Again text
        const playAgainText = this.add.bitmapText(this.scale.width / 2, 500, "MinecraftFont", "Play Again", 64).setOrigin(0.5);

        //  Home text
        const homeText = this.add.bitmapText(this.scale.width / 2, 600, "MinecraftFont", "Home", 64).setOrigin(0.5);

        //  Set the text as interactables
        playAgainText.setInteractive();
        homeText.setInteractive();

        //  Interaction part
        playAgainText.on("pointerdown", () => {
            this.scene.start("myScene");
        });

        homeText.on("pointerdown", () => {
            this.scene.start("menuScene");
        });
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
}