//3.	Um campeonato de corrida possui 8 pilotos. 
//•	armazene os tempos de cada piloto 
//•	descubra: 
//o	o campeão 
//o	o último colocado 
//o	a média dos tempos 



let tempos = [62, 58, 75, 60, 66, 70, 59, 80];
let pilotos = ["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8"];

let menor = tempos[0];
let maior = tempos[0];
let soma = 0;
let campeao = 0;
let ultimo = 0;

for (let i = 0; i < tempos.length; i++) {
    soma += tempos[i];

    if (tempos[i] < menor) {
        menor = tempos[i];
        campeao = i;
    }

    if (tempos[i] > maior) {
        maior = tempos[i];
        ultimo = i;
    }
}

console.log("Campeão:", pilotos[campeao], "-", menor);
console.log("Último:", pilotos[ultimo], "-", maior);
console.log("Média:", soma / tempos.length);