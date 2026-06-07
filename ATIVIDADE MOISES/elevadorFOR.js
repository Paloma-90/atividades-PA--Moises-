//2.	Simule um elevador: 
//	mostre todos os andares do prédio do 10 até o térreo. 



for (let andar = 10; andar >= 0; andar--) {
  if (andar === 0) {
    console.log("Térreo");
  } else {
    console.log(`Andar ${andar}`);
  }
}