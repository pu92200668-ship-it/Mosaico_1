const config = {

type: Phaser.AUTO,

width: window.innerWidth,
height: window.innerHeight,

scale:{
mode: Phaser.Scale.FIT,
autoCenter: Phaser.Scale.CENTER_BOTH
},

scene:[
    Carga,
    Inicio,
    Juego
]

};

const game = new Phaser.Game(config);

class Juego extends Phaser.Scene {

    constructor(){
        super("Juego");
    }

}