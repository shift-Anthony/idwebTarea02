// --- La Herramienta ---
function estaEn(arr, elemento) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === elemento) { return true; }
  }
  return false;
}

function diferenciaSimetrica(a, b) {
  const diferencia = [];
  for (let i = 0; i < a.length; i++) {
    const elemento = a[i];
    if (!estaEn(b, elemento) && !estaEn(diferencia, elemento)) {
      diferencia.push(elemento);
    }
  }

  for (let i = 0; i < b.length; i++) {
    const elemento = b[i];
    if (!estaEn(a, elemento) && !estaEn(diferencia, elemento)) {
      diferencia.push(elemento);
    }
  }

  return diferencia;
}

//Ejecucion del programa
const arr1 = [1, 2, 3, 4, 5, 5,-2,-3];
const arr2 = [1,-2, 3, 4, 6, 7,1,3,0];
alert(`La diferencia simetrica de [${arr1}] y [${arr2}] es : [${diferenciaSimetrica(arr1,arr2)}]`)