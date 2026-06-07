let distancia = 100; 
let rodadas = 0;    

while (distancia > 0) {
    rodadas++;
   
    distancia = distancia - (7 - 5); 
    
    console.log(`Rodada ${rodadas}: Distância que falta = ${distancia} metros.`);
}

console.log(`\nO policial alcançou o ladrão em ${rodadas} rodadas!`);