function estaEn(arr, elemento) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === elemento) { return true; }
    }
    return false;
}

function esSubconjunto(a, b) {
    for (let i = 0; i < a.length; i++) {
        const elemento = a[i];
        if (!estaEn(b, elemento)) {
            return false;
        }
    }
    return true;
}

//ejecucion del programa
const conjuntoGrande = [1, 2, 3, 4, 5, 'a', 'b'];

const arreglo1 = [1, 3, 'a']; // si es subconjunto
const arreglo2 = [1, 3, 'c']; // no es subconjunto

alert(`[${arreglo1}] es subconjunto de [${conjuntoGrande}]: ${esSubconjunto(arreglo1, conjuntoGrande)}`); // true
alert(`[${arreglo2}] es subconjunto de [${conjuntoGrande}]: ${esSubconjunto(arreglo2, conjuntoGrande)}`); // false