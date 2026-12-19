// Importações do projeto
let teclado = require('prompt-sync')();

//Entrada de dados
console.log(`Digite o primeiro valor`);
let valor1 = teclado();

console.log(`Digite o segundo valor`);
let valor2 = teclado();
//Processamento
let v1 = parseFloat(valor1);
let v2 = parseFloat(valor2);

//SAÍDA
console.log(`Valor1: ${valor1}`);
console.log(`Valor2: ${valor2}`);
console.log(`A soma deles é ${v1 + v2}`);
