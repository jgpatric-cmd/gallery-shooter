class HighScoreScene extends Phaser.Scene {
    constructor() {
        super("highScoreScene");
    }

    create() {
        //  Timer to track inactivity
        this.startAttractTimer(15000);
        this.input.keyboard.on("keydown", this.resetAttractTimer, this);
        this.input.on("pointerdown", this.resetAttractTimer, this);

        this.add.bitmapText(this.scale.width / 2, 80, "MinecraftFont", "HIGH SCORES", 48).setOrigin(0.5);

        const scores = JSON.parse(localStorage.getItem("highScores")) || [];

        if (scores.length == 0) {
            this.add.bitmapText(
                this.scale.width / 2,
                180,
                "MinecraftFont",
                "No scores yet!",
                28
            ).setOrigin(0.5);
        }
        else {
            for (let i = 0; i < Math.min(scores.length, 10); i++) {
                const entry = scores[i];

                this.add.bitmapText(
                    this.scale.width / 2,
                    160 + i * 40,
                    "MinecraftFont",
                    `${i + 1}. ${entry.name} - ${entry.score} - ${entry.date}`,
                    24
                ).setOrigin(0.5);
            }
        }

        const backText = this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height - 100,
            "MinecraftFont",
            "Back",
            32
        ).setOrigin(0.5).setTint(0x00f5ff);

        backText.setInteractive();

        backText.on("pointerdown", () => {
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