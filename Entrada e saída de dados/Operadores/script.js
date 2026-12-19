console.log(7 + 3);    // 10
console.log(7 - 3);    // 4
console.log(7 * 3);    // 21
console.log(7 / 3);    // 2.3333...
console.log(7 % 3);    // 1   (resto)
console.log(7 ** 3);   // 343 (expoente)

console.log(Math.floor(9 / 2)); //Math.floor ou Math.trunc para dividir números inteiros


//Operador +
//Se pelo menos um dos operandos for uma string, 
// o + vira concatenação de strings e converte o 
// outro lado também para string. 
console.log(1 + 2);         // 3
console.log("1" + 2);       // "12"
console.log(1 + "2");       // "12"
console.log("preço: " + 5); // "preço: 5"

//Já os demais operadores aritméticos fazem o caminho 
// contrário: convertem strings em números:
console.log("10" - 2);   // 8
console.log("10" * 2);   // 20
console.log("10" / "2"); // 5

//Operadores comparação
console.log(5 === 5);    // true
console.log(5 === "5");  // false  (tipos diferentes)
console.log(5 == "5");   // true   (== faz coerção)
console.log(5 !== "5");  // true
console.log(5 != "5");   // false

let t = false;
let b = false;

console.log(t || b);

//Operador ??
//Só funciona quando a variável é null ou undefinded
//comparação entre ?? e ||
let v = 0;
console.log(v || 10) //10
console.log(v || 10) //0 já que 0 não é nulo

//Spread e rest
//Spread expande um iterável
const nums = [1,2,3];
const otherNums = [0, ...nums, 4,5];
let numsText = "";

for(let i of otherNums){
    numsText += `${i} `;
}
console.log(numsText);

//Operador Ternário em JavaScript
const age = 20;
const maior = age >= 18 ? "Adulto" : "Menor";
console.log(maior);

const count = 1;
const label = count <= 1 ? "item" : "itens"
console.log(`${count} ${label}`);
