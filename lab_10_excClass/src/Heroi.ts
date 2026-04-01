type categoria = "Espadachim" | "Mago" | "Arqueiro";

export class Heroi {
    nome: string;
    categoria: categoria;
    ataque: number;
    custo: number;
    recurso: number;

    constructor(nome: string, categoria: categoria, ataque: number, custo: number) {
        this.nome = nome;
        this.categoria = categoria;
        this.ataque = ataque;
        this.custo = custo;
        
        if (this.categoria === "Espadachim") {
            this.recurso = 50;
        } else if (this.categoria === "Mago") {
            this.recurso = 40;
        } else if (this.categoria === "Arqueiro") {
            this.recurso = 10;
        }else {
            this.recurso = 0;
        }
    }

    private getNomeRecurso(): string {
        if (this.categoria === "Espadachim") return "stamina";
        if (this.categoria === "Mago") return "mana";
        if (this.categoria === "Arqueiro") return "flechas";
        return "recurso";
    }

    atacar(): void {
        if (this.recurso >= this.custo) {
            this.recurso -= this.custo;
            console.log(`ataque de ${this.nome} bem sucedido,  restando ${this.recurso} de recurso`);
        } else {
            console.log(`${this.nome} não tem recursos suficientes para atacar!`);
        }
    }
}