let input = require('fs').readFileSync('numeros.txt', 'utf8');
let linhas = input.split('\n');

let v1 = parseInt (linhas[0]);
let v2 = parseInt (linhas[1]);

console.log('X =', v1 + v2);

