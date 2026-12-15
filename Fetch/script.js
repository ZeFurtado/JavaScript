const { type } = require("node:os");
const { json } = require("node:stream/consumers");

async function BuscarUsers () {
    try{
        const resposta = fetch(
            "https://jsonplaceholder.typicode.com/users"
        )

        
        if((await resposta).ok) console.log(`consulta bem sucedida`);

        const users = (await resposta).json;
        
        return users;

    }catch(error){
        console.log(`Erro: ${error}`);
    }
}

const users = BuscarUsers();

console.log(typeof(users));

users.catch