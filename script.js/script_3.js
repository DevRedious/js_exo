const input = prompt("Salut, bienvenue dans ma super pyramide ! Combien d'étages veux-tu ?");
const n = Number(input);

if (!Number.isInteger(n) || n <= 0) {
    console.log("Entrée invalide.");
} else {
    for (let i = 1; i <= n; i++) {
        const espaces = " ".repeat(n - i);
        const briques = "#".repeat(i);
        console.log(espaces + briques);
    }
}
