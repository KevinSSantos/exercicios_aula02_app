
//Exercicio calculadora simples//

const soma = (a, b) => a + b;
console.log(soma(5, 3));           // 8


const subtrair = (a, b) => a - b;
console.log(subtrair(10, 4));       // 6


const multiplicar = (a, b) => a * b;
console.log(multiplicar(3, 7));     // 21


const dividir = (a, b) => {
if (b === 0) {
    return 'Erro: Divisão por zero não é permitida.';
}
return a / b;

};
console.log(dividir(20, 4));        // 5
console.log(dividir(10, 0));        // Erro: Divisão por zero não é permitida.











