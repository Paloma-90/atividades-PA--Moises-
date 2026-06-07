//3.	Crie uma função que gere nomes aleatórios de personagens:
//A função deve combinar sílabas aleatórias.



function gerarNomes() {
    let silabas = ["Pa", "lu", "mo", "le", "da", "ne", "to", "ri","co","fa","zu"];

    for (let i = 0; i < 7; i++) {
        let nome =
            silabas[Math.floor(Math.random() * silabas.length)] +
            silabas[Math.floor(Math.random() * silabas.length)];

        console.log(nome);
    }
}

gerarNomes();