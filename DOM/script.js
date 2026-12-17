let titulo = document.querySelector("h1");
let tituloh2 = document.querySelectorAll("h2");
let btlight = document.querySelector("#btlight");
let box = document.querySelectorAll('.box');

titulo.textContent = 'Aula 09 manipular css';

let image = document.querySelector("#foto");
image.setAttribute('src', './image.jpg');

titulo.style.color = "red";
titulo.style.backgroundColor = "purple";
btlight.setAttribute('class', 'azul');
box[0].setAttribute('class', 'escura');

let tela = document.querySelector('main');
let btnDark = document.querySelector('#btdark');
let btnLight = document.querySelector('#btlight');

btnDark.addEventListener('click', modoDark);
btnLight.addEventListener('click', modoLight);

function modoDark(){
    console.log('Modo Dark Ativado');
    tela.classList.add('dark');
    tela.classList.remove('light');
}
function modoLight(){
    console.log('Modo Light Ativado');
    tela.classList.add('light');
    tela.classList.remove('dark');
}   