function calcularTotal(num1,num2, callback){
    alert("La operacion se realiza en otra funcion");
    const totalPrecio = num1+num2;
    callback(totalPrecio);
}

function mostrarPrecios(total){
    alert(`El total de los precios es: ${total}  `)
}
//ejecucion del programa
calcularTotal(90,40,mostrarPrecios);