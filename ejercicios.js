// Crea una lista vacía llamada "listaGenerica".
// Crea una lista de lenguajes de programación llamada "lenguagesDeProgramacion con los siguientes elementos: 'JavaScript', 'C', 'C++', 'Kotlin' y 'Python'.
// Agrega a la lista "lenguagesDeProgramacion los siguientes elementos: 'Java', 'Ruby' y 'GoLang'.
// Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion.
// Crea una función que muestre en la consola todos los elementos de la lista "lenguagesDeProgramacion en orden inverso.
// Crea una función que calcule el promedio de los elementos en una lista de números.
// Crea una función que muestre en la consola el número más grande y el número más pequeño en una lista.
// Crea una función que devuelva la suma de todos los elementos en una lista.
// Crea una función que devuelva la posición en la lista donde se encuentra un elemento pasado como parámetro, o - 1 si no existe en la lista.
// Crea una función que reciba dos listas de números del mismo tamaño y devuelva una nueva lista con la suma de los elementos uno a uno.
// Crea una función que reciba una lista de números y devuelva una nueva lista con el cuadrado de cada número.


listaGenerica = [];
lenguagesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

lenguagesDeProgramacion.push('Java', 'Ruby', 'GoLang');
//console.log(lenguagesDeProgramacion);

function mostrarLenguages() {
    for (let lenguaje of lenguagesDeProgramacion) {
        console.log(lenguaje);
    }
}

function mostrarLenguagesInverso() {
    for (let i = lenguagesDeProgramacion.length - 1; i >= 0; i--) {
        console.log(lenguagesDeProgramacion[i]);
    }
}
function sumaElementos() {

    for (let i = 0; i < lenguagesDeProgramacion.length; i++) {
        listaGenerica.push(i + 1); // Agrega números del 1 al tamaño de la lista
    }
    //console.log(listaGenerica.length);
}

function promedio() {
    sumaElementos();
    let suma = 0;
    for (let i = 0; i < listaGenerica.length; i++) {
        suma += lista[i];
    }
    let promedioCalculado = suma / listaGenerica.length;
    console.log(`El promedio es: ${promedioCalculado}`);

}

function numeroMayorYMenor() {
    suma = 0;
    for (let i = 0; i < lenguagesDeProgramacion.length; i++) {
        listaGenerica.push(i + 1); // Agrega números del 1 al tamaño de la lista
    }
    let mayor = Math.max(...listaGenerica);
    let menor = Math.min(...listaGenerica);
    console.log(`El número mayor es: ${mayor} y el número menor es: ${menor}`);
    console.log(listaGenerica);

}


function elementoEnLista() {
    let elemento = -3; // Elemento a buscar

    sumaElementos();
    let posicion = listaGenerica.indexOf(elemento);
    if (posicion !== -1) {
        console.log(`El elemento ${elemento} se encuentra en la posición: ${posicion}`);
        return posicion;
    } else {
        console.log(`El elemento ${elemento} no se encuentra en la lista.`);
        return -1;
    }
}

function cuadradoDeNumeros() {
    sumaElementos();
    let listaCuadrados = [];
    for (let i = 0; i < listaGenerica.length; i++) {
        listaCuadrados.push(listaGenerica[i] * listaGenerica[i]);
    }
    console.log('Números originales:', listaGenerica);
    console.log('Números al cuadrado:', listaCuadrados);
}


cuadradoDeNumeros();
elementoEnLista();
sumaElementos();
numeroMayorYMenor();

// Ejemplo de uso de la función promedio
let numerosEjemplo = [10, 20, 30, 40, 50];
promedio(numerosEjemplo);

mostrarLenguages();
mostrarLenguagesInverso();