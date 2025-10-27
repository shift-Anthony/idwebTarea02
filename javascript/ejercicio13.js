function elementosUnicos(arr) {
    const unicos = [];
    for (let i = 0; i < arr.length; i++) {
        const elemento = arr[i];
        let contador = 0;
        for (let j = 0; j < arr.length; j++) {
            if (arr[j] === elemento) {
                contador++;
            }
        }
        if (contador === 1) unicos.push(elemento);
    }
    return unicos;
}

// Ejecucion del programa
const numeros = [1, 5, 2, 4, 1, 5, 3, 8, 2, 7, 7, 8, 0, 2, -1];
alert(`Los elementos unicos en [${numeros}] son [${elementosUnicos(numeros)}]`);