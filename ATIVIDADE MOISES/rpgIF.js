
//2.	Em um jogo RPG: 
//•	guerreiros usam espada 
//•	magos usam cajado 
//•	arqueiros usam arco 
//Leia a classe do jogador e mostre sua arma principal.



const prompt = require("prompt-sync")();

let jogador = prompt("Digite o clã: ");

if (jogador == "guerreiro") {
    console.log("Arma: espada");
} else if (jogador == "mago") {
    console.log("Arma: cajado");
} else if (jogador == "arqueiro") {
    console.log("Arma: arco");
} else {
    console.log("Clã inválida");
}