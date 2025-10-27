
//Funcion declaradaF
function Promedio(nota1, nota2, nota3) {
    return (nota1 + nota2 + nota3) / 3;
}

//Funcion Expresada
const promedio = function (nota1, nota2, nota3) {
    return (nota1 + nota2 + nota3) / 3;
};

//Funcion de flecha con bloque
const promedio1 = (nota1, nota2, nota3) => {
    return (nota1 + nota2 + nota3) / 3;
};

//Funcion de flecha en una sola linea
const promedio2 = (nota1, nota2, nota3) => (nota1 + nota2 + nota3) / 3;

//Inicio del Programa
let n1 = parseInt(prompt("Ingrese la primera nota"));
let n2 = parseInt(prompt("Ingrese la segunda nota"));
let n3 = parseInt(prompt("Ingrese la tercera nota"));

alert(`Su promedio es ${(promedio2(n1, n2, n3))}`);



