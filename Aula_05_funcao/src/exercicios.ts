import readlineSync from 'readline-sync';

//------------- Exercicio 1 ----------------------

// Função Tradicional
function maiuscula(m: string) {
  return m.toUpperCase();
}

// Arrow Function
const maiusculaArrow = (m: string): string => m.toUpperCase();


const entradaUsuario = readlineSync.question("Digite a frase que deseja transformar em maiuscula: ");

console.log("Via Função Tradicional:", maiuscula(entradaUsuario));
console.log("Via Arrow Function:", maiusculaArrow(entradaUsuario));

// ----- Exercicio 2 -----

function elevar (a: number, b: number) : void {
  console.log("O", a, "elevado a", b, "é:", a**b);
}
const elevarArrow = (a: number, b: number) : number => {
  return a**b;
};

const numeroUsu = readlineSync.questionInt("Informe a base da exponenciacao: ");
const usuNumero = readlineSync.questionInt("Informe o expoente da exponenciacao: ");

console.log(elevar(numeroUsu, usuNumero));
console.log("O", numeroUsu, "elevado a", usuNumero, "é:", elevarArrow(numeroUsu, usuNumero));

// ----- Exercicio 3 -----

function dobrarNumeros (a: number[]): number[] {
  return a.map((a: number) => a * 2);
}

const dobrarNumerosArrow = (a: number[]): number[] => a.map((a: number) => a * 2);

const numeros = [1, 2, 3, 4, 5];

console.log("Via Função Tradicional:", dobrarNumeros(numeros));
console.log("Via Arrow Function:", dobrarNumerosArrow(numeros));

// ----- Exercicio 4 -----

type Funcionario = {
  nome: string;
  cargo: string;
};

const funcionarios: Funcionario[] = [
  { nome: "Marcos", cargo: "Desenvolvedor" },
  { nome: "Fernanda", cargo: "Gerente" },
  { nome: "Carlos", cargo: "Desenvolvedor" },
  { nome: "Joana", cargo: "Analista" }
];
const cargoDesejado:string = "Desenvolvedor";

function filtrarFuncionariosPorCargo(funcionarios: Funcionario[], cargo: string): Funcionario[] {
  return funcionarios.filter((funcionario: Funcionario) => funcionario.cargo === cargo);
}

const funcionariosFiltrados = filtrarFuncionariosPorCargo(funcionarios, cargoDesejado);
console.log("Funcionários com o cargo desejado:", funcionariosFiltrados);

// ----- Exercicio 5 -----

type aluno = {
  nome: string;
  nota: number;
};

const alunos: aluno[] = [
  { nome: "Alice", nota: 8 },
  { nome: "Bruno", nota: 5 },
  { nome: "Carla", nota: 7 },
  { nome: "Daniel", nota: 6 }
];

function filtrarAlunosAprovados(alunos: aluno[], notaMinima: number): aluno[] {
  return alunos.filter((aluno: aluno) => aluno.nota >= notaMinima);
}

const notaMinima: number = 7;
const alunosAprovados = filtrarAlunosAprovados(alunos, notaMinima);
console.log("Alunos aprovados:", alunosAprovados);

// ----- Exercicio 6 -----

type evento = {
  nome: string;
  mes: string;
};

const eventos: evento[] = [
  { nome: "Workshop Typescript", mes: "Janeiro" },
  { nome: "Hackathon", mes: "Março" },
  { nome: "Conferencia de IA", mes: "Janeiro" }
];

const mesDesejado: string = "Janeiro";

function filtrarEventosPorMes(eventos: evento[], mes: string): evento[] {
  return eventos.filter((evento: evento) => evento.mes === mes);
}

const eventosFiltrados = filtrarEventosPorMes(eventos, mesDesejado);
console.log("Eventos no mês desejado:", eventosFiltrados);