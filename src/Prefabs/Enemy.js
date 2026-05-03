//  Create an Enemy class that has the functionality of the Phaser.Physics.Arcade.Sprite
class Enemy extends Phaser.Physics.Arcade.Sprite {
    //  This runs when we create an Enemy object using new
    //  Why scene here? Does this refer to the scene that called this class?
    constructor(scene, x, y, textureKey, health, speed) {
        //  Call the parent's constructor
        super(scene, x, y, textureKey);
        //  Go to the texture manager and grab the texture labeled Enemy


        //  House keeping is done
        //  Add THIS object to the scene
        scene.add.existing(this);           //  Render system (show to screen)
        scene.physics.add.existing(this);   //  Physics system (allow physics capabilities)

        this.setDepth(0);   //  Set to the same level as the missiles

        //  Enemy properties
        this.speed = speed;   //  Central location so that it is easier to change the speed
                            //  in the future

        this.health = health;  //  We should get this as a parameter

    }

    //  What do we want the enemy to check for every frame?
    update(time, delta) {

        //  We want to keep track of the player's position so we can have the enemies 
        //  "aim" and go towards the player

    }

    //  Functions to create
    takeDamage(dmg) {
        this.health -= dmg;
        console.log("Enemy health:", this.health);

        //  Check if the enemy died
        if (this.health <= 0) {
            this.die();
            return true;
       }

       return false;
    }

    die() {
        this.setActive(false);
        this.setVisible(false);
        this.body.enable = false;
    }

    spawn(x, y, health, speed) {
    
        this.body.enable = true;
        this.setPosition(x, y);
        this.health = health;
        this.speed = speed;

        this.setActive(true);
        this.setVisible(true);
    }

    respawnAtTop() {
        const x = Phaser.Math.Between(50, this.scene.scale.width - 50);
        const y = -50;

        this.setPosition(x, y);

        //  Reset the enemy movement
        this.setVelocity(0,0);
        this.setVelocityY(this.speed);
    }
}