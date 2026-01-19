const phrase = prompt("Tu veux dire quoi au bot ?") ?? "";
const msg = phrase.trim();

function isAllUppercase(s) {
    const letters = s.match(/[A-Za-zÀ-ÖØ-öø-ÿ]/g);
    if (!letters || letters.length === 0) return false;
    return letters.every((ch) => ch === ch.toUpperCase());
}

if (msg.endsWith("?")) {
    console.log("Ouais Ouais...");
} else if (isAllUppercase(msg)) {
    console.log("Pwa, calme-toi...");
} else if (msg.toLowerCase().includes("fortnite")) {
    console.log("on s' fait une partie soum-soum ?");
} else if (msg.length === 0) {
    console.log("t'es en PLS ?");
} else {
    console.log("balek.");
}
