
//Exercicio calculadora simples//
console.log("=== EXERCÍCIO 1 ===");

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
console.log(dividir(15, 3));        // 5
console.log(dividir(10, 0));        // Erro: Divisão por zero não é permitida.


console.log("\n=== EXERCÍCIO 2 ===");

function classificarIdade(idade) {
    if (idade < 0) {
        return "Idade inválida";
    } else if (idade <= 12) {
        return "Criança";
    } else if (idade <= 17) {
        return "Adolescente";
    }
    else if (idade <= 64) {
        return "Adulto";
    } else {
        return "Idoso";
    } 
}

console.log(classificarIdade(-5));   // Esperado: "Idade inválida"
console.log(classificarIdade(8));    // Esperado: "Criança"
console.log(classificarIdade(15));   // Esperado: "Adolescente"
console.log(classificarIdade(30));   // Esperado: "Adulto"
console.log(classificarIdade(70));   // Esperado: "Idoso"


// EXERCÍCIO 4: CONTADOR DE PARES E ÍMPARES//

console.log("\n=== EXERCÍCIO 4 ===");

function contarParesImpares(numeros) {
    let pares = 0;
    let impares = 0;
    for (let numero of numeros) {
        if (numero % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
    }
    return { pares, impares };
}

const resultado1 = contarParesImpares([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
console.log(resultado1); // Esperado: { pares: 5, impares: 5 }

const resultado2 = contarParesImpares([2, 4, 6, 8]);
console.log(resultado2); // Esperado: { pares: 4, impares: 0 }

const resultado3 = contarParesImpares([1, 3, 5, 7, 9]);
console.log(resultado3); // Esperado: { pares: 0, impares: 5 }


// EXERCÍCIO 5: VALIDADOR DE SENHA (BÔNUS)//

function validarSenha(senha) {
    const temMaiuscula = senha !== senha.toLowerCase();
    const temMinuscula = senha !== senha.toUpperCase();
    const temNumero = /\d/.test(senha);
    const comprimentoValido = senha.length >= 8;
    return temMaiuscula && temMinuscula && temNumero && comprimentoValido;
}

console.log("\n=== EXERCÍCIO 5 (BÔNUS) ===");
console.log(validarSenha("Abc12345"));   // true
console.log(validarSenha("abc12345"));   // false (sem maiúscula)
console.log(validarSenha("ABC12345"));   // false (sem minúscula)
console.log(validarSenha("AbcDefgh"));   // false (sem número)
console.log(validarSenha("Abc123"));     // false (menos de 8 caracteres)


// EXERCÍCIO 6: CONVERSOR DE TEMPERATURA //


function celsiusParaFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}
function fahrenheitParaCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5/9;
}
function celsiusParaKelvin(celsius) {
    return celsius + 273.15;
}

console.log("\n=== EXERCÍCIO 6 (BÔNUS) ===");
console.log(celsiusParaFahrenheit(0));      // Esperado: 32
console.log(celsiusParaFahrenheit(100));    // Esperado: 212
console.log(fahrenheitParaCelsius(32));     // Esperado: 0
console.log(fahrenheitParaCelsius(212));    // Esperado: 100
console.log(celsiusParaKelvin(0));          // Esperado: 273.15
console.log(celsiusParaKelvin(100));        // Esperado: 373.15