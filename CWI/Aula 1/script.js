const pessoa = {nome: 'Airton Souza', idade: '55'};

console.log(pessoa.nome);

pessoa.nome = 'Jeferson Souza';

console.log(pessoa.nome);

const mensagem = 'Olá pessoas';

console.log(mensagem);

const idade = Number(pessoa.idade);

console.log(typeof(pessoa.nome));
console.log(typeof(pessoa.idade));
console.log(typeof(idade));


const fs = require('node:fs');
const { text } = require('node:stream/consumers');

function LerArquivo() {
    try{
        const texto = fs.readFileSync(`/home/lukhas_daniel/repo/token.txt`, 'utf8');
        console.log(`Leitura bem sucedida`);
        return texto;
    }catch(e){
        console.log(`Erro ao abrir arquivo`);
        console.log(`Erro: ${e}`);
    }
    
}

const texto = LerArquivo();
const textoSpace = texto.split(" ");
const linkGit = `https://@github.com/ZeFurtado/JavaScript.git`;

//Continuar com Split para montar o link

console.log(texto);

const maiusculo = texto.toUpperCase();
const minusculo = texto.toLowerCase();

console.log(`${maiusculo}`);
console.log(`${minusculo}`);

console.log(texto.length);











