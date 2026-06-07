//3.	Simule uma perseguição: 
//•	um policial corre 7 metros por rodada 
//•	um ladrão corre 5 metros 
//•	ambos começam com 100 metros de distância 
//Mostre quantas rodadas serão necessárias para alcançar o ladrão.




let distancia = 100; 
let rodadas = 0;    

while (distancia > 0) {
    rodadas++;
   
    distancia = distancia - (7 - 5); 
    
    console.log(`Rodada ${rodadas}: Distância que falta = ${distancia} metros.`);
}

console.log(`\nO policial alcançou o ladrão em ${rodadas} rodadas!`);