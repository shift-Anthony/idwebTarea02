function sumarPositivos(arreglo) {
    let numeros = "";
    let suma = 0;
    for (const num of arreglo) {
        if (num > 0) {
            suma += num;
            numeros = numeros + num + ",";
        }
    }
    alert(`la suma es ${suma}
    Elementos sumados: ${numeros}`)
}

// ejecucion del programa
sumarPositivos([1, -5, 1, 0, 20, 5, -2,7]);