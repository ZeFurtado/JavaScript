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

function LerArquivo() {
    try{
        const texto = fs.readFileSync(`/home/lukhas_daniel/repo/token.txt`, 'utf8');
        console.log(`Leitura bem sucedida`);
        console.log(`${texto}`);
        console.log(`Tipo texto: ${typeof(texto)}`);
        return texto;
    }catch(e){
        console.log(`Erro ao abrir arquivo`);
        console.log(`Erro: ${e}`);
    }
    
}

const leitura = LerArquivo();
console.log(`Leitura ${leitura}`);





