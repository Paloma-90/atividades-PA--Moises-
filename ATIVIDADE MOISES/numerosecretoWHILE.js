//	Faça um sistema onde: 
//	o jogador deve adivinhar um número secreto 
//	enquanto errar, o jogo continua. 



const prompt = require("prompt-sync")();

let numeroSecreto = 37; 
let chute = Number(prompt("Adivinhe o número secreto: "));

while (chute !== numeroSecreto) {
    console.log("Errou! Tente novamente.");

    chute = Number(prompt("Adivinhe o número secreto: "));
}

console.log("Parabéns! Você acertou!");