const meuMap = new Map();

meuMap.set(1, "Ozzy Osbourne");
meuMap.set(2, "Zakk Wylde");

const arrayFromMap = Array.from(meuMap);

meuMap.forEach(function (valor, chave){
    console.log(`Chave: ${chave} Valor: ${valor}`);
})

let array = [1, 2, 3, 4, 5];
