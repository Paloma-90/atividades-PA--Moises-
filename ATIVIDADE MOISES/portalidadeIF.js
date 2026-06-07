//	Um portal mágico só abre para pessoas com: 
//	idade maior que 16 
//	e que possuam uma “pedra mágica” 
//O programa deve verificar se a pessoa pode entrar.



const prompt = require("prompt-sync")();

let idade = prompt("Digite sua idade: ");
let pedra = prompt("Tem pedra mágica? ");

if (idade > 16 && pedra == "sim") {
    console.log("Pode entrar no portal mágico!");
} else {
    console.log("Não pode entrar.");
}