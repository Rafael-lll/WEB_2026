export class Aluno {
    nome: string;
    idade: number;
    curso: string;
    matricula: string;

    constructor(nome: string, idade: number, curso: string, matricula: string) {
        this.nome = nome;
        this.idade = idade;
        this.curso = curso;
        this.matricula = matricula;
    }

    imprimirInformacoes(): void {
        console.log(`Nome: ${this.nome}`);
        console.log(`Idade: ${this.idade}`);
        console.log(`Curso: ${this.curso}`);
        console.log(`Matrícula: ${this.matricula}`);
    }
}