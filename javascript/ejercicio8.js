function invertirArreglo(arreglo) {
    const arregloInvertido = [];
    //Se invierten las posiciones en el nuevo arreglo
    for (let i = arreglo.length - 1; i >= 0; i--) {
        arregloInvertido.push(arreglo[i]);
    }
    alert(`El arreglo invertido de [${arreglo}] es:
        [${arregloInvertido}] `)
}

//Ejecucion del programa
const primerArreglo = ['c', 'b', 'a', 2, 1];
invertirArreglo(primerArreglo);