class MeeleEnemy extends Enemy {
    constructor(scene, x, y, health, speed) {
        //  Call the base Enemy constructor
        super(scene, x, y, "meleeEnemy1", health, speed);

        //  Rotate so that the sprite faces in the direction it moves
        //  this.setRotation(-Math.PI / 2);

        //  Play moving animation
        this.play("meleeEnemyAnimation");
    }

    update(time, delta) {
        //  Basic downward movement
        this.move(delta);

        //  Deactivate if it gets offscreen
        if (this.y > this.scene.game.config.height) {
            this.respawnAtTop();
        }
    }

    move(delta) {
        const player = this.scene.player;

        //  Downward movement
        this.y += this.speed * (delta / 1000);

        //  Horizontal Chase
        const chaseSpeed = 100;

        if (player.x < this.x) {
            this.x -= chaseSpeed * (delta / 1000);
        }
        else if (player.x > this.x) {
            this.x += chaseSpeed * (delta / 1000);
        }
    }

    respawnAtTop() {
        const x = Phaser.Math.Between(50, this.scene.scale.width - 50);
        this.setPosition(x, -50);
        this.setVelocity(0,0);    
    }
}