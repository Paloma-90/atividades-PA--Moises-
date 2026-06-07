//2.	Armazene 10 planetas em um vetor e: 
//•	mostre apenas os que começam com a letra “M”. 


let planetas = [
    "Mercúrio",
    "Vênus",
    "Terra",
    "Marte",
    "júpter",
    "Saturno",
    "Urano",
    "Netuno",
    "Plutão",
    "kepler",

];

for (let i = 0; i < planetas.length; i++) {
    if (planetas[i][0] === "M") {
        console.log(planetas[i]);
    }
}