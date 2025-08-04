
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = []
let numeroMaximo = 10;

function asignarTextoelemento (elemento, texto) {
    let elementoHtml = document.querySelector(elemento);
    elementoHtml.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeusuario = parseInt(document.getElementById('valorUsuario').value);

    if (numeroDeusuario === numeroSecreto) {
        asignarTextoelemento('p', `¡Felicidades! Has acertado el número secreto en ${intentos} ${intentos === 1 ? 'vez' : 'veces'}`);//  se llama otra  funcion  el  if  es operador  ternario
        asignarTextoelemento('h1', '¡Felicidades!');

        document.getElementById('reiniciar').removeAttribute('disabled');
    

    } else {
        if (numeroDeusuario > numeroSecreto) {
            asignarTextoelemento('p', 'el numero  secreto es menor que ' + numeroDeusuario);

        } else {
            asignarTextoelemento('p', 'el numer  secreto es mayor que ' + numeroDeusuario);
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = ''; // el numeral es id
    document.querySelector('#valorUsuario').focus();
    
}

function generarNumerosecreto() {
    let numeroGenerado = Math.floor(Math.random() * 10) + 1; // si el numero ya fue sorteado, vuelve a llamar a la funcion
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    // si ya  sorteamos  ntodos los numeros vualeve  a llamar la  funcion
    if (listaNumerosSorteados.length === numeroMaximo) {
        asignarTextoelemento('p', 'ya se sortearon todos los numeros posibles')
        
    } else {
        
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumerosecreto(); //  revisa  si esta en la lista si esta se vuelve a llamar a la funcion
        } else {
            listaNumerosSorteados.push(numeroGenerado); // caso  contarrio  agrega  el numero a la lista
            return numeroGenerado; // y retorna  un numero
        }
    }

}

function condicionesIniciales() {
    asignarTextoelemento('p', `Indica un numero del 1 al ${numeroMaximo}`);  // funcion el texto
    asignarTextoelemento('h1', 'juego del numero secreto!');    // funcion  texto pequeño
    numeroSecreto = generarNumerosecreto(); // funcion que genera un jumero secreto nuevo
    intentos = 1;                             // se reinicia el contador de intentos
}

function reiniciarJuego() {
    limpiarCaja();// funcion  limpiar caja
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled', true); // el boton de reinicia queda desabilitado
}




condicionesIniciales();


