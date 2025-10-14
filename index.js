// let titulo document.querySelector('h1');
// titulo.innerHTML = 'Jogo do número secreto';
let numeroSecreto = gerarNumeroAleatorio();


exibirTextoNaTela = ('h1', 'Jogo do número secreto');
exibirTextoNaTela = ('p', 'Escolha um número de 1 a 25');

let paragrafo = document.querySelector('p');
paragrafo.innerHTML = 'Escolha um numero de 1 a 10!';

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}
exibirTextoNaTela = ('h1', 'Jogo do Número Secreto 2');
exibirTextoNaTela = ('p', 'Escolha um número de 1a 10');

function verificarchute(){
    let chute = querySelector('input').value;
    
    if (chute == numeroSecreto);{
        exibirTextoNaTela = ('h1', 'Acertou!');
        exibirTextoNaTela = ('p', 'Você descobriu o número secreto!');
    } else {
        if (chute > numeroSecreto){
            exibirTextoNaTela('p', 'O número secreto é menos');
        } else {
            exibirTextoNaTela('p', 'O número secreto é maior');

        
        }
    }
}
function gerarNumeroAleatorio(){
    return parseInt(Math.random() * 10 + 1);
}