
interface Vehicule {
    faire: string;
    modele: string;
    annee: number;
    start(): void;
}


class Voiture implements Vehicule {
    faire: string;
    modele: string;
    annee: number;

    constructor(faire: string, modele: string, annee: number) {
        this.faire = faire;
        this.modele = modele;
        this.annee = annee;
    }

    start(): void {
        console.log("Car engine started");
    }
}


const maVoiture = new Voiture("Toyota", "Corolla", 2022);


maVoiture.start();


console.log(`Voiture: ${maVoiture.faire} ${maVoiture.modele} (${maVoiture.annee})`);