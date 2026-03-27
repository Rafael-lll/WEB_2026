const numerosX: number[] = [5, 2, 9, 1, 3]; 
numerosX.sort();
console.log(numerosX);
numerosX.sort((a, b) => b - a);
console.log(numerosX);

const nomes: string[] = ['Maria', 'João', 'Ana', 'Carlos']; 

nomes.sort((a, b) => a.localeCompare(b));
console.log(nomes);