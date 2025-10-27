function contarUnicos(arreglo) {
    const unicos = [];
    for (let i = 0; i < arreglo.length; i++) {
        const elemento = arreglo[i];
        if (arreglo.indexOf(elemento) === i) unicos.push(elemento);

    }
    alert(`Los elementos unicos en el arreglo [${arreglo}] son: ${unicos.length} 
        Lista de elementos unicos: [${unicos}]`)
}

//ejecucion del programa
const arr = ['ca', 'bc', 'ad', 'c', 'b', 1, 1, 2, 3, 2, 3, 5, 2, 6, 6];
contarUnicos(arr);