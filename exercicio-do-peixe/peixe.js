// Poderia usar const no lugar de var
var config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,

    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);

var peixinho;

function preload(){
    // Carregar a imagem e dar o "apelido" de mar
    this.load.image('mar', 'assets/bg_azul-escuro.png');
    this.load.image('logo', 'assets/logo-inteli_branco.png');
    this.load.image('peixe', 'assets/peixes/tartaruga.png');
    this.load.image('alga1', 'assets/alga1.webp')
}
function create(){
    // adicionar mar à tela nas coordenadas 400, 600
    this.add.image(400, 300, 'mar');
    this.add.image(400, 525, 'logo').setScale(0.5);
    peixinho = this.add.image(400, 300, 'peixe').setOrigin(0.5, 0.5);
    peixinho.setFlip(true, false);
    this.add.image(150, 500, 'alga1').setScale(0.5);
    this.add.text(300, 100, 'Exercício do Peixinho');
    this.add.text(550, 500, 'Abra o terminal \npara ver a resposta')
}
function update(){
    peixinho.x = this.input.x;
    peixinho.y = this.input.y;
}
