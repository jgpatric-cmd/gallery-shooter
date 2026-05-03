class RangedEnemy extends Phaser.GameObjects.PathFollower {
    constructor(scene, x, y, health, speed) {
        //  Path
        const curve = new Phaser.Curves.Spline([
            x, y,
            x, y + 100
        ]);

        //  Call the base Enemy constructor
        super(scene, x, y, "rangedEnemy1", health, speed);

        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.health = health;
        this.speed = speed;

        //  Projectile stuff
        this.projectileSpeed = 400;

        //  Rotate so that the worm faces in the direction it moves
        this.setRotation(Math.PI);

        //  Play the move animation
        this.play("rangedEnemyAnimation");
    }

    update(time, delta) {
        //  Deactivate if it gets offscreen
        if (this.y > this.scene.game.config.height) {
            this.respawnAtTop();
        }

        if (this.state === "entering") {
            this.y += this.speed * (delta / 1000);

            if (this.y >= this.targetY) {
                this.y = this.targetY;
                this.startHoverPath();
                this.state = "hovering";
            }
        }

        if (this.state === "hovering") {
            this.shootAtPlayer(time);
        }
    }

    spawn(x, y, health, speed) {
        this.health = health;
        this.speed = speed;

        //  Shooting variables
        this.shootCooldown = 1500;      //  1.5 seconds
        this.lastShotTime = 0;          //  Reset every time a shot is made

        this.setActive(true);
        this.setVisible(true);
        this.body.enable = true;

        this.setPosition(x, -80);   //  Starts offscreen

        this.targetY = 120;         //  Where it should stop
        this.state = "entering";
    }

    takeDamage(amount) {
        this.health -= amount;

        if (this.health <= 0) {
            this.die();
            return true;
        }

        return false;
    }

    die() {
        this.stopFollow();

        this.setActive(false);
        this.setVisible(false);
        this.body.enable = false;
    }

    startHoverPath() {
        const width = this.scene.scale.width;

        const left = width * 0.2;
        const right = width * 0.8;
        const center = this.x;

        const points = [
            center, this.targetY,
            left, this.targetY + 20,
            right, this.targetY - 20,
            center, this.targetY
        ];

        const curve = new Phaser.Curves.Spline(points);

        this.setPath(curve);

        this.startFollow({
            from: 0,
            to: 1,
            delay: 0,
            duration: 10000,
            ease: "Sine.easeInOut",
            repeat: -1,
            yoyo: true,
        });
    }

    shootAtPlayer(time) {
        if (time < this.lastShotTime + this.shootCooldown) {    //  Check if enough time as passed since the last shot
            return;
        }

        this.lastShotTime = time;

        const projectile = this.scene.enemyProjectiles.get();

        if (projectile) {
            projectile.setActive(true);
            projectile.setVisible(true);
            projectile.body.enable = true;

            projectile.setPosition(this.x, this.y);

            //  
            this.scene.physics.moveToObject(
                projectile,
                this.scene.player,
                this.projectileSpeed
            );

            //  Fix the angle of the sprite
            const angle = Phaser.Math.Angle.Between(
                projectile.x,
                projectile.y,
                this.scene.player.x,
                this.scene.player.y
            );

            projectile.setRotation(angle);
        }
    }
}