//3.	Crie uma “chuva de meteoros”: 
//	mostre 50 linhas 
//	em cada linha exiba uma quantidade aleatória de “☄” 
//Math.floor() — não esquecer o math aredonda casa decimal para baixo para o "floor"




for (let i = 0; i < 50; i++) {

    let quantidade = Math.floor(Math.random() * 15) + 1;
    
    console.log("☄".repeat(quantidade));
}
