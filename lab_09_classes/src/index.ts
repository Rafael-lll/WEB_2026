import { Aluno } from "./Aluno";

const aluno1 = new Aluno("Rafael", 20, "ADS", "BT305");
aluno1.imprimirInformacoes();

import { Livro } from "./Livro";

const livro1 = new Livro("O Senhor dos Anéis", "J.R.R. Tolkien", 1954, "HarperCollins");
const livro2 = new Livro("1984", "George Orwell", 1949, "Secker & Warburg");
livro1.exibirDados();
livro2.exibirDados();


import { Usuario } from "./Usuario";
const usuario1 = new Usuario("Rafael", "rafael@example.com");
usuario1.boasVindas();

import { Carro } from "./Carro";
const carro1 = new Carro("Toyota", "Corolla", 2020);
carro1.mostrarCarro();
carro1.ano = 2021;
carro1.mostrarCarro();

import { Produto } from "./Produto";
const produto1 = new Produto("Notebook", 2999.99);
produto1.mostrarInformacoes();