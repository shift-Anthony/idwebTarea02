function mulitploArreglo(arreglo, num) {
    const arr = []
    //Se guarda en un nuevo arreglo los elementos multiplos y se cuenta al final
    for (let i = 0; i <= arreglo.length; i++) {
        if (arreglo[i] % num == 0) arr.push(arreglo[i]);
    }
    alert(`Los elementos que son multiplos de ${num} en el arreglo [${arreglo}] son ${arr.length}
        lista de elementos: [${arr}] `)
}

//Ejecucion del programa
const primerArreglo = [2, 4, 5, 2, 1, 2, 8, 10, 15, 3, 9, 27];
const elemento = 3;
mulitploArreglo(primerArreglo,elemento);