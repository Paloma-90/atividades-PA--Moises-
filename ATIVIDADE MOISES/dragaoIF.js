//3.	Um dragão acorda dependendo: 
//	da temperatura 
//	do nível de barulho 
//	e do horário
//Regras:
//	acorda se temperatura > 35 
//	OU barulho > 80 
//	MAS dorme novamente se for após meia-noite 
//Informe se o dragão acordou ou não.


const prompt = require("prompt-sync")();

let temperatura = Number(prompt("Digite a temperatura: "));
let barulho = Number(prompt("Digite o nível de barulho: "));
let horario = Number(prompt("Digite a hora: "));

if ((temperatura > 35 || barulho > 80) && horario !== 0) {
    console.log("O dragão acordou!");
} else {
    console.log("O dragão continua dormindo.");
}