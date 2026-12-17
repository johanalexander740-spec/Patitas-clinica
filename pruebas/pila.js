const Pila = require('../src/Pila');

function verificar(nombre, condicion) {
    if (!condicion()) {
        throw new Error(`Fallo: ${nombre}`);
    }
    console.log(`OK: ${nombre}`);
}

const pila = new Pila();

verificar('La pila comienza vacía', () =>
    pila.estaVacia() &&
    pila.verTope() === null &&
    pila.desapilar() === null &&
    pila.tamanio() === 0
);

pila.apilar('A');
pila.apilar('B');
verificar('Apilar actualiza el tope y el tamaño', () =>
    !pila.estaVacia() &&
    pila.verTope() === 'B' &&
    pila.tamanio() === 2
);

verificar('Desapilar devuelve primero el último dato agregado', () =>
    pila.desapilar() === 'B' &&
    pila.verTope() === 'A' &&
    pila.tamanio() === 1
);

verificar('Desapilar el último dato deja la pila vacía', () =>
    pila.desapilar() === 'A' &&
    pila.estaVacia() &&
    pila.verTope() === null &&
    pila.tamanio() === 0
);
