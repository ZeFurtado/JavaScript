const map1 = new Map();

map1.set("a", 1);
map1.set("b", 2);
map1.set("c", 3);
map1.set("a", 4);
// Expected output: 1

map1.set("a", 97);

console.log(map1.get("a"));
// Expected output: 97

console.log(map1.size);
// Expected output: 3

map1.delete("b");

console.log(map1.size);
// Expected output: 2



console.log(map1.get("a"));

//Forma incorreta de declarar maps
const wrongMap = new Map();

wrongMap["bla"] = "blaa";
wrongMap["bla2"] = "blaa2";

console.log(wrongMap);

console.log(wrongMap.has("bla"));
console.log(wrongMap.delete("bla"));
console.log(wrongMap);

//Forma correta de declarar maps
//A maneira correta para armazenar dados dentro do Map é através do set(key,value)

const contacts = new Map();
contacts.set("Jessie", {phone: "213-555-1234", address:  "Uma rua qualquer"});

console.log(`Has Jessie? ${contacts.has("Jessie")}`); //True


let Hilary = contacts.get("Hilary");
console.log(Hilary); //Undefined

contacts.set("Hilary", {phone: "617-555-4321", address: "321 S 2nd St"});

console.log(`Jessie? ${contacts.get("Jessie")}`);

console.log(`Delete Raymond? ${contacts.delete("Raymond")}`); //False
console.log(`Delete Jessie? ${contacts.delete("Jessie")}`); //True

console.log(`Map size ${contacts.size}`);

console.log(`Was deleted? ${contacts.delete()}`);

//Mais exemplos usando Map
console.log(`//Mais exemplos usando Map`);
const myMap = new Map();

const keyString = "uma string";
const keyObj = {};
const keyFunc = function () {};

//Setando os valores
console.log(`//Setando os valores`);
myMap.set(keyString, "valor associado a uma string");
myMap.set(keyObj, "valor associado a uma keyObj");
myMap.set(keyFunc, "Valor associado a uma função");

console.log(`Tamanho de myMap ${myMap.size}`); //3

//Obetendo os valores
console.log(`//Obetendo os valores`);
const getString = myMap.get(keyString);
const getObj = myMap.get(keyObj);
const getFunc = myMap.get(keyFunc);

console.log(`Get String ${getString}`);
console.log(`getObj ${getObj}`);
console.log(`getFunc ${getFunc}`);


myMap.get("a string"); // "valor associado a 'a string'"
// porque keyString === 'a string'
myMap.get({}); // undefined, porque keyObj !== {}
myMap.get(function () {}); // undefined, porque keyFunc !== function () {}


//Usando NaN como chaves de Map
console.log(`//Usando NaN como chaves de Map`);
const myMap2 = new Map();
myMap2.set(NaN, "Not a number");

let getNaN = myMap2.get(NaN);

console.log(`NaN ${getNaN}`);

myMap2.set(Number("blabla"), "not a number??");

console.log(`NaN! ${myMap2.get(NaN)}`);


//Iterando o Map com for of
console.log(`//Iterando o Map com for of`)
const myMap3 = new Map();
myMap3.set(0, "Zero");
myMap3.set(1, "one");

for(const [chave, valor] of myMap3){
    console.log(chave + " = " + valor);
}
// 0 = zero
// 1 = um

for(const key of myMap3.keys()){
    console.log(key);
}
// 0
// 1

for(const valor of myMap3.values()){
    console.log(`Valor: ${valor}`);
}
//zero
//one

for(const [chave, valor] of myMap3.entries()){
    console.log(`Chave: ${chave} Valor: ${valor}`);
}

//Iterando o Map com forEach();
console.log(`//Iterando o Map com forEach();`)
myMap3.forEach(function (value, key){
    console.log(`Valor: ${value} = ${key}`);
});

//Relação com Arrays
console.log(`Relação com arrays`);
const kvArray = [
    ["key1", "value1"],
    ["key2", "value2"]
];

const myMap4 = new Map(kvArray);

console.log(`Valor1 ${myMap4.get("key1")}`);

const arrayMap = Array.from(myMap4);

myMap4.forEach(function (valor, chave){
    console.log(`Valor: ${valor} Chave: ${chave}`);
})

// Use o Array.from() para transformar um map em um Array bidimensional de chaves e valores
console.log(Array.from(myMap4)); // Irá exibir para você o mesmo Array como um Array chave-valor

// Uma forma sucinta de fazer o mesmo, utilizando a sintaxe spread
console.log([...myMap4]);

// Ou use os iteradores keys() ou values(), e os converta para um array
console.log(Array.from(myMap4.keys())); // ["key1", "key2"]
console.log(Array.from(myMap4.values())); // ["value1", "value2"]

//Clonando e mesclando Maps
console.log(`Clonando e mesclando Maps`);
const original = new Map([[1, "um"]]);

const clone = new Map(original);

console.log(clone.get(1)); //um
console.log(original === clone); // false (Útil para comparações superficiais)

const first = new Map([
    [1, "one"],
    [2, "two"],
    [3, "three"],
]);

const second = new Map([
    [1, "uno"],
    [2, "dos"],
])

// Mescla dois maps. A última chave a se repetir vence.
// O operador spread essenciamente converte um Map para um Array
const merged = new Map([...first, ...second]);
const merged2 = new Map([...first, ...second, [2, "Zwei"]]);

console.log(merged.get(1)); // uno
console.log(merged.get(2)); // dos
console.log(merged.get(3)); // three


console.log(merged2.get(1))//uno
console.log(merged2.get(2))//Zwei
console.log(merged2.get(3))//three
//Relação com Arrays
const kvArray2 = [
    ["key1", "value1"],
    ["key2", "value2"]
]

const myMap5 = new Map(kvArray2);
