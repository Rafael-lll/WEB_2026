const frutas: string[] = ['banana', 'maçã', 'laranja', 'uva'];
const numeros: number[] = [5, 2, 9, 1, 3];

let contador: number = 0;

numeros.forEach((item, index) => numeros[index] = item * 2);

console.log(numeros);