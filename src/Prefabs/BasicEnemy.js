class BasicEnemy extends Enemy {
    constructor(scene, x, y, health, speed) {
        //  Call the base Enemy constructor
        super(scene, x, y, "basicEnemy1", health, speed);
        
        //  Rotate so that the worm faces in the direction it moves
        this.setRotation(-Math.PI / 2);

        //  Plays the animation called wormSquiggle that was created in the scene that called this
        this.play("basicEnemyAnimation");
    }

    update(time, delta) {
        //  Basic downward movement
        this.move(delta);

        //  Deactive if it gets offscreen
        if (this.y > this.scene.game.config.height + 50) {
            this.respawnAtTop();
        }
    }

    move(delta) {
        this.y += this.speed * (delta / 1000);
    }
}