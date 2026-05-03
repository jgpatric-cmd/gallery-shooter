//  Create the class for the missles
class Missile extends Phaser.Physics.Arcade.Sprite {
    constructor (scene) {
        super(scene, 0, 0, 'missile');

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.speed = Phaser.Math.GetSpeed(400, 1);
        this.setDepth(0);   //  missile under the ship
    }

    fire (x, y) {
        this.setPosition(x, y);
        //  this.setAngle(270);
        this.setActive(true);
        this.setVisible(true);
        this.body.enable = true;
    }

    update (time, delta) {
        this.y -= this.speed * delta;

        if (this.y < 0) {
            this.setActive(false);
            this.setVisible(false);
        }
    }
}