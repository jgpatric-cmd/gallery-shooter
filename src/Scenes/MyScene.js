class MyScene extends Phaser.Scene {
    constructor() {
        super('myScene');

        //  Key class members
        this.aKey = null;
        this.dKey = null;

        //  Ship stuff
        this.shipSpeed = 200;   //  pixels per second

        //  Enemy stuff
        this.basicEnemySpeed = 50;
        this.meleeEnemySpeed = 75;
        this.rangedEnemySpeed = 50;

    }

    preload() {
        this.preloadAssets();
    }

    create() {
        this.createKeys();
        this.createPlayer();
        this.createGroups();
        this.createAnimations();
        this.createCollisions();
        this.createUI();
        this.createSounds();
        this.createStarfield();

        //  Wave Stuff
        this.currentWave = 0;
        this.enemiesAlive = 0;  //  Used to track when to start next wave
        this.startNextWave();

        //  DEBUGGER
        // this.debugStartWave(3);
    }

    update(time, delta) {
        //  Let the Player handle the movement
        this.player.update(this.aKey, this.dKey, this.wKey, this.sKey, delta);
        this.handleShooting();
        this.updateStarfield(delta);

        //  Deload the enemy projectiles
        this.cleanupEnemyProjectiles();
    }

    //  PRELOAD FUNCTIONS -----------------------------------------------------------------------------------------------------------------------------------------------------------------------
    preloadAssets() {
        //  Load the player sprite and the missle sprite
        //      The player's sprite must be named playerSpaceship so that the
        //      Player class can grab it (it only grabs things name playerSpaceship - ln 8)
        this.load.image("playerSpaceship", "assets/Spaceshooter/PNG/Sprites/Ships/spaceShips_001.png");
        this.load.image("missile", "assets/Spaceshooter/PNG/Sprites/Missiles/spaceMissiles_040.png");

        //  Load enemy sprites
        this.load.image("basicEnemy1", "assets/Enemies/Enemy sprites/worm.png");
        this.load.image("meleeEnemy1", "assets/Enemies/Enemy sprites/spinner.png");
        this.load.image("rangedEnemy1", "assets/Enemies/Enemy sprites/barnacle.png");

        //  Load the walking sprites
        this.load.image("basicEnemy2", "assets/Enemies/Enemy sprites/worm_walk.png");
        this.load.image("meleeEnemy2", "assets/Enemies/Enemy sprites/spinner_spin.png");
        this.load.image("rangedEnemy2", "assets/Enemies/Enemy sprites/barnacle_bite.png");

        //  Load the projectile for ranged enemy
        this.load.image("enemyProjectile", "assets/Enemies/Enemy sprites/slime_squashed.png");

        //  Load audio assets
        this.load.audio("shipHit", "assets/Sci-fi sounds/Audio/explosionCrunch_000.ogg");
        this.load.audio("missileExplosion", "assets/Sci-fi sounds/Audio/impactMetal_000.ogg");

        //  Load animation for missiles assets
        this.load.image("explosion1", "assets/Spaceshooter/PNG/Sprites/Effects/spaceEffects_008.png");
        this.load.image("explosion2", "assets/Spaceshooter/PNG/Sprites/Effects/spaceEffects_009.png");
        this.load.image("explosion3", "assets/Spaceshooter/PNG/Sprites/Effects/spaceEffects_010.png");
        this.load.image("explosion4", "assets/Spaceshooter/PNG/Sprites/Effects/spaceEffects_011.png");
        this.load.image("explosion5", "assets/Spaceshooter/PNG/Sprites/Effects/spaceEffects_012.png");
        this.load.image("explosion6", "assets/Spaceshooter/PNG/Sprites/Effects/spaceEffects_013.png");
        this.load.image("explosion7", "assets/Spaceshooter/PNG/Sprites/Effects/spaceEffects_014.png");
        this.load.image("explosion8", "assets/Spaceshooter/PNG/Sprites/Effects/spaceEffects_015.png");
        this.load.image("explosion9", "assets/Spaceshooter/PNG/Sprites/Effects/spaceEffects_016.png");

        //  Load the bitmap font
        this.load.bitmapFont("MinecraftFont", "assets/Fonts/MinecraftFont_0.png", "assets/Fonts/MinecraftFont.fnt");

        //  Load stars for starfield
        this.load.image("star", "assets/Spaceshooter/PNG/Sprites/Effects/spaceEffects_017.png");
    }

    //  CREATE FUNCTIONS -----------------------------------------------------------------------------------------------------------------------------------------------------------------------
    createKeys() {
        this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
        this.wKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        this.sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
    }
    createPlayer() {
        this.player = new Player(this, 200, game.config.height - 50, this.shipSpeed );
    }
    createGroups() {
        //  Create the  missiles GROUP
        this.missiles = this.physics.add.group({
            classType: Missile,
            maxSize: 30,
            runChildUpdate: true
        });
        //  Create the basicEnemies GROUP
        this.basicEnemies = this.physics.add.group({
            classType: BasicEnemy,
            maxSize: 20,
            runChildUpdate: true
        });
        //  Create the meeleEnemies GROUP
        this.meleeEnemies = this.physics.add.group({
            classType: MeeleEnemy,
            maxSize: 10,
            runChildUpdate: true
        });
        //  Create the rangedEnmies GROUP
        this.rangedEnemies = this.physics.add.group({
            classType: RangedEnemy,
            maxSize: 10,
            runChildUpdate: true
        });
        //  Create enemyProjectiles GROUP
        this.enemyProjectiles = this.physics.add.group({
            defaultKey: "enemyProjectile",
            maxSize: 30,
            runChildUpdate: true
        });

    }
    createAnimations() {
        this.anims.create({
            key: "basicEnemyAnimation",
            frames: [
                { key: "basicEnemy1"},
                { key: "basicEnemy2"}
            ],
            frameRate: 6,
            repeat: -1
        });
        this.anims.create({
            key: "meleeEnemyAnimation",
            frames: [
                { key: "meleeEnemy1"},
                { key: "meleeEnemy2"}
            ],
            frameRate: 6,
            repeat: -1
        });
        this.anims.create({
            key: "rangedEnemyAnimation",
            frames: [
                { key: "rangedEnemy1"},
                { key: "rangedEnemy2"}
            ],
            frameRate: 6,
            repeat: -1
        });
        this.anims.create({
            key: "enemyExplosion",
            frames: [
                { key: "explosion1" },
                { key: "explosion3" },
                { key: "explosion5" },
                { key: "explosion7" },
                { key: "explosion9" },
            ],
            frameRate: 18,
            repeat: 0
        });
    }
    createCollisions() {
        //  Collision Handler missiles and basic enemies
        this.physics.add.overlap(
            this.missiles,
            this.basicEnemies,
            this.handleMissileEnemyCollision,
            null,
            this
        );
        //   Collision Handler missiles and meele enemies
        this.physics.add.overlap(
            this.missiles,
            this.meleeEnemies,
            this.handleMissileEnemyCollision,
            null,
            this
        );
        //   Collision Handler missiles and ranged enemies
        this.physics.add.overlap(
            this.missiles,
            this.rangedEnemies,
            this.handleMissileEnemyCollision,
            null,
            this
        );
        
        //  Collision Handler player and basic enemies
        this.physics.add.overlap(
            this.player,
            this.basicEnemies,
            this.handlePlayerEnemyCollision,
            null,
            this
        );
        //  Collision Handler player and melee enemies
        this.physics.add.overlap(
            this.player,
            this.meleeEnemies,
            this.handlePlayerEnemyCollision,
            null,
            this
        );
        //  Collision Handler player and ranged enemies
        this.physics.add.overlap(
            this.player,
            this.rangedEnemies,
            this.handlePlayerEnemyCollision,
            null,
            this
        );
        
        //  Collision Handler player and enemy projectiles
        this.physics.add.overlap(
            this.player,
            this.enemyProjectiles,
            this.handleEnemyProjectilePlayerCollision,
            null,
            this
        );

        //  Collision Handler missiles and enemy projectiles
        this.physics.add.overlap(
            this.missiles,
            this.enemyProjectiles,
            this.handleMissileEnemyProjectileCollision,
            null,
            this
        );
    }
    createUI() {
        this.hpText = this.add.bitmapText(20, 20, "MinecraftFont", "HP: 3", 36);

        this.score = 0;

        this.scoreText = this.add.bitmapText(20, 80, "MinecraftFont", "Score: 0", 36);

        //  Wave UI
        this.waveText = this.add.bitmapText(
            this.scale.width / 2,
            this.scale.height / 2,
            "MinecraftFont",
            "Wave: " + this.currentWave,
            80
        ).setOrigin(0.5);

        this.waveText.setVisible(false);
    }
    spawnBasicEnemy() {
        const enemy = this.basicEnemies.get();

        if (enemy) {
            const x = Phaser.Math.Between(50, game.config.width - 50);
            const y = -50;  //  Off screen

            enemy.spawn(x, y, 3, this.basicEnemySpeed);  //
            this.enemiesAlive++;
        }
    }
    spawnMeleeEnemy() {
        const enemy = this.meleeEnemies.get();
        
        if (enemy) {
            const x = Phaser.Math.Between(50, game.config.width - 50);
            const y = -50;  //  Off screen

            enemy.spawn(x, y, 2, this.meleeEnemySpeed);
            this.enemiesAlive++;
        }
    }
    spawnRangedEnemy() {
        const enemy = this.rangedEnemies.get();

        if (enemy) {
            const x = Phaser.Math.Between(100, game.config.width - 100);
            const y = -80;

            enemy.spawn(x, y, 2, this.rangedEnemySpeed);
            this.enemiesAlive++;
        }
    }
    spawnWave(waveNumber) {
        const basicCount = 3 + waveNumber;
        const meleeCount = 1 + Math.floor(waveNumber / 2);
        const rangedCounter = Math.floor(waveNumber / 2);

        for (let i = 0; i < basicCount; i++) {
            this.time.delayedCall(i * 800, () => {
                this.spawnBasicEnemy();
            });
        }

        for (let i = 0; i < meleeCount; i++) {
            this.time.delayedCall(i * 800, () => {
                this.spawnMeleeEnemy();
            });
        }

        for (let i = 0; i < rangedCounter; i++) {
            this.time.delayedCall(i * 800, () => {
                this.spawnRangedEnemy();
            });
        }
    }
    startNextWave() {
        this.currentWave++;
        this.enemiesAlive = 0;  //  Reset at the start of everywave

        this.waveText.setText("Wave: " + this.currentWave);
        this.waveText.setVisible(true);

        this.time.delayedCall(2000, () => { //  After 2 seconds run this code
            this.waveText.setVisible(false);
            this.spawnWave(this.currentWave);
        });
    }
    checkWaveComplete() {
        if (this.enemiesAlive <= 0) {
            this.time.delayedCall(1000, () => {
                this.startNextWave();
            });
        }
    }
    debugStartWave(waveNumber) {
        this.currentWave = waveNumber;
        this.enemiesAlive = 0;

        this.waveText.setText("Debug Wave: " + this.currentWave);
        this.waveText.setVisible(true);

        this.time.delayedCall(1000, () => {
            this.waveText.setVisible(false);
            this.spawnWave(this.currentWave);   
        })
    }
    createSounds () {
        this.missileHitSound = this.sound.add("missileExplosion");
        this.playerHitSound = this.sound.add("shipHit");
    }
    playEnemyExplosion(x, y) {
        const explosion = this.add.sprite(x,y, "explosion1");

        explosion.play("enemyExplosion");

        explosion.on("animationcomplete", () => {
            explosion.destroy();
        });
    }
    createStarfield() {
        this.stars = [];

        const starCount = 100;

        for (let i = 0; i < starCount; i++) {
            const x = Phaser.Math.Between(0, this.scale.width);
            const y = Phaser.Math.Between(0, this.scale.height);

            const star = this.add.sprite(x, y, "star");

            star.setDepth(-10); //  way behind everything else

            const scale = Phaser.Math.FloatBetween(0.2, 0.8);
            star.setScale(scale);

            star.speed = scale * 100;       //  speed proportional to size

            this.stars.push(star);

        }
    }

    //  UPDATE FUNCTIONS -----------------------------------------------------------------------------------------------------------------------------------------------------------------------
    handleMissileEnemyCollision(missile, enemy) {

        missile.setActive(false);
        missile.setVisible(false);
        missile.body.enable = false;        //  prevents further collisions

        this.missileHitSound.play();

        const died = enemy.takeDamage(1);

        //  Update UI
        //  Only give points once when the enemy dies
        if (died) {
            this.playEnemyExplosion(enemy.x, enemy.y);

            this.score += 100;
            this.scoreText.setText("Score: " + this.score);

            this.enemiesAlive--;

            this.checkWaveComplete();
        }
    }
    handlePlayerEnemyCollision(player, enemy) {
        player.takeDamage(1);

        //  Update the UI
        this.hpText.setText("HP: " + player.hp);

        enemy.setActive(false);
        enemy.setVisible(false);
        enemy.body.enable = false;

        this.playerHitSound.play();

        this.enemiesAlive--;

        this.checkWaveComplete();
        console.log("enemies alive is " + this.enemiesAlive);
    }
    handleShooting() {
        //  Fire projectile
        if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
            const missile = this.missiles.get();

            if (missile) {
                missile.fire(this.player.x, this.player.y);
            }
        }
    }
    handleEnemyProjectilePlayerCollision(player, projectile) {
        projectile.setActive(false);
        projectile.setVisible(false);
        projectile.body.enable = false;

        this.playerHitSound.play();

        player.takeDamage(1);
        this.hpText.setText("HP: " + player.hp);
    }
    handleMissileEnemyProjectileCollision (missile, projectile) {
        missile.setActive(false);
        missile.setVisible(false);
        missile.body.enable = false;

        this.missileHitSound.play();

        projectile.setActive(false);
        projectile.setVisible(false);
        projectile.body.enable = false;
    }
    cleanupEnemyProjectiles() {
        this.enemyProjectiles.children.each((projectile) => {
            if (!projectile.active) return;

            if (
                projectile.x < - 50 ||                      //  Left of screen
                projectile.x > this.scale.width + 50 ||     //  Right of screen
                projectile.y < -50 ||                       //  Above screen
                projectile . y > this.scale.height + 50     //  Below screen
            ) {
                projectile.setActive(false);
                projectile.setVisible(false);
                projectile.body.enable = false;
            }
        })
    }
    updateStarfield(delta) {
        for (let star of this.stars) {
            star.y += star.speed * (delta / 1000);

            if (star.y > this.scale.height) {
                star.y = 0;
                star.x = Phaser.Math.Between(0, this.scale.width);
            }
        }
    }
}