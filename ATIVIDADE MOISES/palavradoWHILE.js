//1.	Peça uma palavra mágica até o usuário digitar: 
//abracadabra.



const prompt = require("prompt-sync")();

let palavra;

do {
    palavra = prompt("Digite a palavra mágica para abrir o portal: ");

    if (palavra !== "abracadabra") {
        console.log("Palavra errada! Tente novamente...");
    }

} while (palavra !== "abracadabra");

console.log("✨ PORTAL ABERTO! Você acertou a palavra mágica! ✨");