"use strict";

class Voiture {
    faire;
    modele;
    annee;
    constructor(faire, modele, annee) {
        this.faire = faire;
        this.modele = modele;
        this.annee = annee;
    }
    start() {
        console.log("Car engine started");
    }
}

const maVoiture = new Voiture("Toyota", "Corolla", 2022);

maVoiture.start();

console.log(`Voiture: ${maVoiture.faire} ${maVoiture.modele} (${maVoiture.annee})`);
