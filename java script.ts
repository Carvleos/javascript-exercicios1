//Desafio 01
let dia = prompt('Qual é o dia da semana?');
if (dia === 'Sábado' || dia=== 'sabado' || dia=== 'sábado' || dia === 'domingo') {
    alert ('Bom final de semana :) ') ;
} else {
    console.log( 'Ainda está na seamana');
    alert('Boa semana');
}

//Desafio número 02
alert ('Vamos ver os seus números');
console.log("Atenção")
let numero = prompt ('Coloque um numero para ver se é positivo ou negatico');
console.log ('Numero pedido digitado')
if (numero>= 0) {
    alert ('Esse número é positivo')

} else { 
    alert('O número é negativo');
}

//Desafio 03

alert('Vamos ver quantos pontos você fez?');
let resposta = Number (prompt('Quantos pontos você fez?'))
console.log('Inserido o ponto')
if (resposta>=100 ) {
    alert ( 'Parabéns, você ganhou o desafio');
} else {
    alert ('Você não atingiu a quantidade minima para vencer o jogo.')
}

//Desafio 04
saldo = 0;
let saldo = Number(prompt('digite quanto você deseja depositar: '));
saldo += resposta; 
alert(' Saldo total é de R$ ${saldo}');

//Desafio 05
let nome = prompt ('Qual seu nome?');
alert(`Bem vindo ${nome}`);
