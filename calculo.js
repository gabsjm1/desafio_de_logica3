// função que realliza o calculo correto de vitórias, subtraíndo a quantidade de derrotas
function partidas(vitorias, derrotas){
    let resultado = vitorias - derrotas
    return resultado
}

// solicita ao usuário a quantidade de vitórias e derrotas em números
let vitorias = Number(prompt("Digite o número de vitórias"))
let derrotas = Number(prompt("Digite o número de derrotas"))

// variável que faz referência à função com parâmetros
let resultado = partidas(vitorias, derrotas)

// estrutura de decisão que classifica o nível do herói conforme o saldo de vitórias
if (resultado <= 10){
    alert("O herói de saldo " + resultado + " está no nível de ferro")
} else if(resultado > 10 && resultado <= 20){
    alert("O herói de saldo " + resultado + " está no nível de bronze")
} else if(resultado > 20 && resultado <= 50){
    alert("O herói de saldo " + resultado + " está no nível de prata")
} else if(resultado > 50 && resultado <= 80){
    alert("O herói de saldo " + resultado + " está no nível de ouro")
} else if(resultado > 80 && resultado <= 90){
    alert("O herói de saldo " + resultado + " está no nível de diamante")
} else if(resultado > 90 && resultado <= 100){
    alert("O herói de saldo " + resultado + " está no nível de lendário")
} else {
    alert("O herói de saldo " + resultado + " está no nível de imortal")
} 