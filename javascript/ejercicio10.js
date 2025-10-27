function mulitploArreglo(arreglo, num) {
    const arr = []
    //Se crea un nuevo arreglo con los elementos pares y se eleva al cuadrado
    for (let i = 0; i <= arreglo.length; i++) {
        if (arreglo[i] % 2 == 0) arr.push(arreglo[i]);
    }
    alert(`Los numeros pares en el arreglo [${arreglo}] son ${arr.length}
        lista de elementos elevados al cuadrado: [${arr}] `)
}

//Ejecucion del programa
const primerArreglo = [2, 4, 5, 2, 1, 2, 8, 10, 15, 3, 9, 27];
const elemento = 3;
mulitploArreglo(primerArreglo, elemento);