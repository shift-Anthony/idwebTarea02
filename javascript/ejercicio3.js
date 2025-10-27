function Calcular(num1, num2, operacion) {
    return operacion(num1, num2);
}

function suma(a, b) { return a + b; }
function resta(a, b) { return a - b; }
function multiplicar(a, b) { return a * b; }
function dividir(a, b) { return a / b; }
function potencia(a, b) { return Math.pow(a, b); }
function radical(a, b) { return Math.pow(a, 1 / b); }

const numero1 = parseInt(prompt("Ingrese el primer numero"));
const numero2 = parseInt(prompt("Ingrese el segundo numero"));
const eleccion = parseInt(prompt(`Ingrese el numero para la operacion a realizar:
    1: Suma
    2: Resta
    3: Multiplicar
    4: Dividir
    5: Potencia
    6: Radicacion`));

if (eleccion == 1) { alert("Elejiste suma: el resultado es: " + Calcular(numero1, numero2, suma)); }
else if (eleccion == 2) { alert("Elejiste resta: el resultado es: " + Calcular(numero1, numero2, resta)); }
else if (eleccion == 3) { alert("Elejiste Multiplicacion: el resultado es: " + Calcular(numero1, numero2, multiplicar)); }
else if (eleccion == 4) { alert("Elejiste Division: el resultado es: " + Calcular(numero1, numero2, dividir)); }
else if (eleccion == 5) { alert("Elejiste Potenciacion: el resultado es: " + Calcular(numero1, numero2, potencia)); }
else if (eleccion == 6) { alert("Elejiste Radicacion: el resultado es: " + Calcular(numero1, numero2, radical)); }