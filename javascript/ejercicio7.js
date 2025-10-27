function minYMax(arreglo) {
    let menor = arreglo[0];
    let mayor = arreglo[0];

    // Recorrer el arreglo
    for (let i = 1; i < arreglo.length; i++) {
        const numeroActual = arreglo[i];
        if (numeroActual < menor) {
            menor = numeroActual;
        }

        if (numeroActual > mayor) {
            mayor = numeroActual;
        }
    }

    return [menor, mayor];
}
//Ejecucion del programa
const numeros = [50, 25, 2, 300, 99, -40, 0];
alert(`El numero menor y el numero mayor del arreglo: [${numeros}] 
    son: [${minYMax(numeros)}] `)