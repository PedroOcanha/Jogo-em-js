// let titulo document.querySelector('h1');
// titulo.innerHTML = 'Jogo do número secreto';
let numeroSecreto = gerarNumeroAleatorio();
 
let titulo = document.querySelector('h1')
titulo.innerHTML = 'Jogo do  Número Secreto 2'

let paragrafo = document.querySelector('p')
paragrafo.innerHTML = 'Escolha um numero de 1 a 10!';

function exibirTextoNaTela(){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}
exibirTextoNaTela = ('h1', 'Jogo do Número Secreto 2')
exibirTextoNaTela = ('p', 'Escolha um número de 1a 10')

function verificarchute(){
    console.log('O botão foi clicado!')
}
function gerarNumeroAleatorio(){
    return parseInt(Math.random() * 10 + 1);
}