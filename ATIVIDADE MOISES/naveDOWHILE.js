//2.	Crie um menu de nave espacial: 
//1 - Abastecer
//2 - Decolar
//3 - Ver combustível
//4 - Sair
//O sistema só encerra quando escolher “Sair”.

const prompt = require("prompt-sync")();

let opcao;
let combustivel = 100;

do {
    console.log("\n=== MENU DA NAVE ESPACIAL ===");
    console.log("1 - Abastecer");
    console.log("2 - Decolar");
    console.log("3 - Ver combustível");
    console.log("4 - Sair");

    opcao = prompt("Escolha uma opção: ");

    switch (opcao) {
        case "1":
            combustivel = 100;
            console.log("Nave abastecida!");
            break;

        case "2":
            if (combustivel > 0) {
                console.log("🚀 Decolando...");
                combustivel -= 20;
            } else {
                console.log("Combustível insuficiente!");
            }
            break;

        case "3":
            console.log(`Combustível atual: ${combustivel}%`);
            break;

        case "4":
            console.log("Encerrando sistema...");
            break;

        default:
            console.log("Opção inválida!");
    }

} while (opcao !== "4");

console.log("Sistema encerrado.");
