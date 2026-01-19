const CODON_TO_AA = {
    UCU: "Sérine",
    UCC: "Sérine",
    UCA: "Sérine",
    UCG: "Sérine",
    AGU: "Sérine",
    AGC: "Sérine",

    CCU: "Proline",
    CCC: "Proline",
    CCA: "Proline",
    CCG: "Proline",

    UUA: "Leucine",
    UUG: "Leucine",

    UUU: "Phénylalanine",
    UUC: "Phénylalanine",

    CGU: "Arginine",
    CGC: "Arginine",
    CGA: "Arginine",
    CGG: "Arginine",
    AGA: "Arginine",
    AGG: "Arginine",

    UAU: "Tyrosine",
    UAC: "Tyrosine",
};

function translateARN(rna) {
    const clean = String(rna).replace(/[^AUCG]/g, "");
    const amino = [];
    for (let i = 0; i + 2 < clean.length; i += 3) {
        const codon = clean.slice(i, i + 3);
        const aa = CODON_TO_AA[codon];
        if (aa) amino.push(aa);
    }
    return amino.join("-");
}

console.log(translateARN("UUACGCAGUAGA"));
console.log(translateARN("CCGUCGUUGCGCUACAGC"));
console.log(translateARN("CCUCGCCGGUACUUCUCG"));
