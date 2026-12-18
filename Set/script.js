var meuSet = new Set();

meuSet.add(1); // meuSet [1]
meuSet.add(5); // meuSet [1, 5]
meuSet.add(5); // 5 já foi adicionando, portanto, meuSet [1, 5]
meuSet.add("texto");
var o = { a: 1, b: 2 };
meuSet.add(o);

meuSet.add({ a: 1, b: 2 }); //  o está referenciando outro objeto

meuSet.has(1); // true
meuSet.has(3); // false, 3 não foi adicionado ao set (Conjunto)
meuSet.has(5); // true
meuSet.has(Math.sqrt(25)); // true
meuSet.has("Texto".toLowerCase()); // true
meuSet.has(o); // true

meuSet.size; // 5

meuSet.delete(5); // remove 5 do set
meuSet.has(5); // false, 5 já foi removido

meuSet.size; // 4, nós simplesmente removemos um valor

console.log(meuSet); // Set { 1, 'texto', { a: 1, b: 2 }, { a: 1, b: 2 } }

//Iterando objetos Set
console.log(`Iterando objetos Set`);

for(let item of meuSet) console.log(item);
for (let itens of meuSet.keys()) console.log(itens);
for (let [key, value] of meuSet.entries()) console.log(`Valor`, value, `Chave`, key);

//Converter Set para um Array
console.log(`Converter Set para um Array`);
const mySet = new Set();
mySet.add("Bigorna");
mySet.add({nome: "Tadilson", QI: 83});

const meuArr = Array.from(meuSet);
meuArr.forEach(function (key){
    console.log(key);
})



