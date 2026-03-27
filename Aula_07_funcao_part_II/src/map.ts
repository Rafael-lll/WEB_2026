const numeros: number[] = [1, 2, 3, 4, 5];

const numerosDobrados: number[] = numeros.map(n => n * 2);
const strings: string[] = numeros.map(n => `Número: ${n}`);

console.log(numerosDobrados);
console.log(strings);

type produto = {id: number, nome: string, preco: number};
const produtos: produto[] = [
    {id: 1, nome: "Mouse", preco: 50.99},
    {id: 2, nome: "Teclado", preco: 49.99},
    {id: 3, nome: "Monitor", preco: 999.99}
];

const nomes: string[] = produtos.map(valor => valor.nome);

const listaFormatada = produtos.map(p =>({
    id: p.id,
    label: `${p.nome} - R$${p.preco.toFixed(2)}`,
    disponivel: true
}));

console.log(listaFormatada);
    