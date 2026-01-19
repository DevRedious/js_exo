function factorielle(n) {
    if (!Number.isInteger(n) || n < 0) return null;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
}

const saisie = prompt("De quel nombre veux-tu calculer la factorielle ?");
const n = Number(saisie);

const f = factorielle(n);
if (f === null) {
    console.log("Entrée invalide.");
} else {
    console.log(`Le résultat est : ${f}`);
}
