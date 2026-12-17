const ListaEnlazada = require('../src/ListaEnlazada');

function verificar(nombre, condicion) {
    if (!condicion()) {
        throw new Error(`Fallo: ${nombre}`);
    }
    console.log(`OK: ${nombre}`);
}

console.log('----- Casos borde del MiniReto 3 -----');

const vacia = new ListaEnlazada();
verificar('Eliminar en lista vacía', () =>
    vacia.eliminar(() => true) === null &&
    vacia.cabeza === null &&
    vacia.cola === null &&
    vacia.obtenerTamanio() === 0
);

const unica = new ListaEnlazada();
unica.agregarAlFinal('único');
verificar('Eliminar el único nodo', () =>
    unica.eliminar(dato => dato === 'único') === 'único' &&
    unica.cabeza === null &&
    unica.cola === null &&
    unica.obtenerTamanio() === 0 &&
    unica.estaVacia()
);

const cabeza = new ListaEnlazada();
cabeza.agregarAlFinal('A');
cabeza.agregarAlFinal('B');
cabeza.agregarAlFinal('C');
verificar('Eliminar la cabeza', () =>
    cabeza.eliminar(dato => dato === 'A') === 'A' &&
    cabeza.cabeza.dato === 'B' &&
    cabeza.cola.dato === 'C' &&
    cabeza.obtenerTamanio() === 2 &&
    cabeza.aArreglo().join(',') === 'B,C'
);

const cola = new ListaEnlazada();
cola.agregarAlFinal('A');
cola.agregarAlFinal('B');
cola.agregarAlFinal('C');
verificar('Eliminar la cola', () =>
    cola.eliminar(dato => dato === 'C') === 'C' &&
    cola.cabeza.dato === 'A' &&
    cola.cola.dato === 'B' &&
    cola.cola.siguiente === null &&
    cola.obtenerTamanio() === 2 &&
    cola.aArreglo().join(',') === 'A,B'
);

const inexistente = new ListaEnlazada();
inexistente.agregarAlFinal('A');
inexistente.agregarAlFinal('B');
const antes = inexistente.aArreglo();
verificar('Eliminar dato inexistente sin alterar la lista', () =>
    inexistente.eliminar(dato => dato === 'X') === null &&
    inexistente.aArreglo().join(',') === antes.join(',') &&
    inexistente.cabeza.dato === 'A' &&
    inexistente.cola.dato === 'B' &&
    inexistente.obtenerTamanio() === 2
);

const despuesCola = new ListaEnlazada();
despuesCola.agregarAlFinal('A');
despuesCola.agregarAlFinal('B');
verificar('Insertar después de la cola', () =>
    despuesCola.insertarDespuesDe(dato => dato === 'B', 'C') &&
    despuesCola.cabeza.dato === 'A' &&
    despuesCola.cola.dato === 'C' &&
    despuesCola.cola.siguiente === null &&
    despuesCola.obtenerTamanio() === 3 &&
    despuesCola.aArreglo().join(',') === 'A,B,C'
);
