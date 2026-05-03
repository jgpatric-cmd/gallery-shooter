// Jefferson Patricio
// Created: 4/29/2026
// Phaser: 3.70.0
//
// Space Shooter Gallery
//
// 
// 
// Art assets from Kenny Assets "Shape Characters" set:
// https://kenney.nl/assets/shape-characters

// debug with extreme prejudice
"use strict"



// game config
let config = {
    parent: 'phaser-game',
    type: Phaser.AUTO,
    width: window.innerWidth,
    height: window.innerHeight,
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    render: {
        pixelArt: true  // prevent pixel art from getting blurred when scaled
    },
    physics: {
        default: "arcade",  //  Use the arcade physics engine
        arcade: {
            debug: false
        }
    },

    scene: [MenuScene, MyScene, GameOverScene, HighScoreScene, AttractScene, ControlsScene, CreditsScene]

    
}



// A convenience object that contains all sprites
// To use: my.sprite.sprite_name
// Where sprite_name is the name of a specific sprite.
let my = {sprite: {}};

const game = new Phaser.Game(config);