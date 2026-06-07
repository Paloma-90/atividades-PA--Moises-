//1.	Um robô está carregando bateria: 
//	enquanto a bateria for menor que 100%, aumente 10%. 


let bateria = 0;

while (bateria < 100) {
  bateria += 10;
  console.log(`Bateria: ${bateria}%`);
}

console.log("Bateria carregada!");