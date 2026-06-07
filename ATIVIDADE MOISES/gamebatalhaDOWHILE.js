//3.	Simule um jogo de batalha: 
//•	jogador e inimigo começam com 100 de vida 
//•	a cada rodada ambos perdem vida aleatória 
//•	continue até alguém morrer 
//Mostre quem venceu.


let vidaJogador = 100;
let vidaInimigo = 100;

do {
    let danoJogador = Math.floor(Math.random() * 20) + 1;
    let danoInimigo = Math.floor(Math.random() * 20) + 1;

    vidaInimigo -= danoJogador;
    vidaJogador -= danoInimigo;

    console.log(`Jogador causou ${danoJogador} de dano.`);
    console.log(`Inimigo causou ${danoInimigo} de dano.`);

    console.log(`Vida do jogador: ${vidaJogador}`);
    console.log(`Vida do inimigo: ${vidaInimigo}`);
    console.log("-------------------");

} while (vidaJogador > 0 && vidaInimigo > 0);

if (vidaJogador > vidaInimigo) {
    console.log("Jogador venceu!");
} else if (vidaInimigo > vidaJogador) {
    console.log("Inimigo venceu!");
} else {
    console.log("🤝 Empate!");
}