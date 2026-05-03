//  Create a class called Player that extends the Phaser.Physics.Arcade.Sprite
//  so that we can have all the properties of Phaser.Physics.Arcade.Sprite
class Player extends Phaser.Physics.Arcade.Sprite {
    //  This automatically runs when we create a Player object using "new Player(...)"
    //  Key idea - this is triggered by "new"
    constructor(scene, x, y, speed){
        //  We also have to call whatever we extend's constructor (in this case that's Phaser.GameObject.Sprite)
        super(scene, x, y, "playerSpaceship");
        //  Go to the texture manager and grab the image named "playerSpaceship"

        //  Now that the house keeping is done, we can do our own thing
        scene.add.existing(this);   //  Add THIS player object to the scene
        scene.physics.add.existing(this);   //  

        this.setDepth(1);   //  Put the ship on top of the layer the missles will be on

        this.speed = speed;   //  Set speed in this central location so that
                            //  it is easier to control the speed of the player in the future
        this.hp = 3;
    }

    //  What do we want the Player object to check for every frame?
    update(aKey, dKey, wKey, sKey, delta) {
        let moveX = 0;   //  If not influenced by the a or d keys, the
                        //  Player object will not move
        let moveY = 0;

        if (aKey.isDown) {
            moveX -= this.speed * (delta / 1000);  //  Moves the player to the left
        }
        if (dKey.isDown) {
            moveX += this.speed * (delta / 1000);  //  Moves the player to the right
        }

        if (wKey.isDown) {
            moveY -= this.speed * (delta / 1000);  //  Moves the player to the left
        }

        if (sKey.isDown) {
            moveY += this.speed * (delta / 1000);  //  Moves the player to the left
        }

        this.x += moveX * this.speed * (delta / 1000);
        this.y += moveY * this.speed * (delta / 1000);
        //  this . x refers to the Player object
        //  move is purely to determine which direction the object should move
        //  this.speed refers to the Player object's speed property
        //  delta is in milliseconds (time since last frame)
        //      by diving by 1000, we convert milliseconds to seconds
        //      this lets us apply speed in the units
        //      pixels per second

        //  Note: without delta, the units would be in 
        //      pixels per frame. Meaning low frame rate = lower speed
        //      and higher frame rate = higher speed

        //  SET THE BOUNDS FOR THE PLAYER OBJECT
        //  Left bound
        if (this.x < 0) {
            this.x = 0;
        }
        //  Right bound
        if (this.x > this.scene.game.config.width) {
            this.x = this.scene.game.config.width;
        }

        //  VERTICAL BOUNDS
        const baseY = this.scene.scale.height - 50;
        const wiggle = this.height * 3;

        const topBound = baseY - wiggle;
        const bottomBound = baseY;
        //  Upper bound
        if (this.y < topBound) {
            this.y = topBound;
        }

        //  Lower bound
        if (this.y > bottomBound) {
            this.y = bottomBound;
        }
    }

    takeDamage(amount) {
        this.hp -= amount;

        if (this.hp <= 0) {
            this.die();
        }
    }

    die() {
        const currentScore = this.scene.score;

        const scores = JSON.parse(localStorage.getItem("highScores")) || [];

        const newScore = {
            name: "PLAYER",
            score: currentScore,
            date: new Date().toLocaleDateString()
        };

        scores.push(newScore);

        scores.sort((a,b) => b.score - a.score);

        const topTen = scores.slice(0, 10);

        localStorage.setItem("highScores", JSON.stringify(topTen));

        const highScore = localStorage.getItem("highScore") || 0;

        if (currentScore > highScore) {
            localStorage.setItem("highScore", currentScore);
        }

        this.setActive(false);
        this.setVisible(false);
        this.body.enable = false;

        this.scene.scene.start("gameOverScene", {
            score: currentScore
        });
    }


}