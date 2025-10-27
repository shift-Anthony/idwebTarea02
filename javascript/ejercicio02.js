const evaluarNumero = (num1) => {
    //Funcion anidada para verificar
    function positivo() {
        return num1 > 0;
    }                    
    function negativo() {
        return num1 < 0;
    }
    function esCero() {
        return num1 === 0;
    }

    alert(`El numero ${num1} es :
        Positivo: ${positivo()}
        Negativo: ${negativo()}
        Es cero: ${esCero()}`);
}

let numero = parseInt(prompt("Ingrese el numero para verificar"));
evaluarNumero(numero);