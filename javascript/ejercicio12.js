function estaEn(arr, elemento) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === elemento) { return true; }
  }
  return false;
}
function calcularOperacionesSimple(arr1, arr2) {
  const union = [];
  const interseccion = [];
  const diferencia = [];
  // union
  for (let i = 0; i < arr1.length; i++) {
    if (!estaEn(union, arr1[i])) {
      union.push(arr1[i]);
    }
  }
  for (let i = 0; i < arr2.length; i++) {
    if (!estaEn(union, arr2[i])) {
      union.push(arr2[i]);
    }
  }
  // interseccion
  for (let i = 0; i < arr1.length; i++) {
    const elemento = arr1[i];
    if (estaEn(arr2, elemento) && !estaEn(interseccion, elemento)) {
      interseccion.push(elemento);
    }
  }
  // diferencias
  for (let i = 0; i < union.length; i++) {
    const elemento = union[i];
    if (!estaEn(interseccion, elemento)) {
      diferencia.push(elemento);
    }
  }
  alert(`Arreglo 1: [${arr1}], Arreglo 2: [${arr2}]
        Union: [${union}]
    Interseccion: [${interseccion}]
    Diferencia: [${diferencia}]`)
}

//Ejecucion del programa
const listaA = [1, 2,2, 4,"d","c","b","a", 1];
const listaB = ['hola',"e", "a", 'b',"h",1,5,3];

calcularOperacionesSimple(listaA, listaB);
