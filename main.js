// a) Klasse Buch erstellen
class Buch {
    constructor(titel, autor, jahr, preisGewonnen) {
        // g) Fehlerbehandlung
        if (typeof titel !== "string") {
            console.error("Fehler: Titel muss ein String sein!");
            return;
        }
        this.titel = titel;
        this.autor = autor;
        this.jahr = jahr;
        this.preisGewonnen = preisGewonnen;
    }
    beschreibung() {
        return `${this.titel}, geschrieben von ${this.autor}, veröffentlicht im Jahr ${this.jahr}, 
        hat ${this.preisGewonnen ? "einen Preis gewonnen" : "keinen Preis gewonnen"}.`;
    }
}


// b) Objekt erstellen
const buch1 = new Buch("Der Herr der Ringe", "JRR Tolkien", 1954, false);


// c) for-in Schleife über Eigenschaften
console.log("Eigenschaften des Buches:");
for (let eigenschaft in buch1) {
    console.log(`${eigenschaft}: ${buch1[eigenschaft]}`);
}


// d) Neue Eigenschaft hinzufügen
buch1.genre = "Fantasy";
console.log("\nAktualisiertes Buchobjekt:");
console.log(buch1);


// e) Funktion aktuellesDatum
function aktuellesDatum() {
    const d = new Date();
    const tag = String(d.getDate()).padStart(2, "0");
    const monat = String(d.getMonth() + 1).padStart(2, "0");
    const jahr = d.getFullYear();
    const stunde = String(d.getHours()).padStart(2, "0");
    const minute = String(d.getMinutes()).padStart(2, "0");
    const sekunde = String(d.getSeconds()).padStart(2, "0");
    return `${tag}.${monat}.${jahr}, ${stunde}:${minute}:${sekunde}`;
}

console.log("\nAktuelles Datum und Uhrzeit:");
console.log(aktuellesDatum());


// f) Zwei String-Methoden
console.log("\nString-Methoden:");
console.log("Titel in Großbuchstaben:", buch1.titel.toUpperCase());
console.log("Anzahl der Zeichen im Titel:", buch1.titel.length);
