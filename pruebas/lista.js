const ListaEnlazada = require('../src/ListaEnlazada');

function verificarLista(nombre, lista, esperado) {
    const arreglo = lista.aArreglo();
    const cabezaEsperada = esperado.length === 0 ? null : esperado[0];
    const colaEsperada = esperado.length === 0
        ? null
        : esperado[esperado.length - 1];
    const cabezaActual = lista.cabeza === null ? null : lista.cabeza.dato;
    const colaActual = lista.cola === null ? null : lista.cola.dato;

    const correcto =
        cabezaActual === cabezaEsperada &&
        colaActual === colaEsperada &&
        lista.tamanio === esperado.length &&
        arreglo.length === esperado.length &&
        arreglo.every((dato, indice) => dato === esperado[indice]) &&
        (lista.cola === null || lista.cola.siguiente === null);

    if (!correcto) {
        throw new Error(`Fallo: ${nombre}`);
    }
    console.log(`OK: ${nombre}`);
}

function crearAtencion(id) {
    return { id };
}

let lista = new ListaEnlazada();
let A = crearAtencion('A');
lista.agregarAlInicio(A);
verificarLista('Agregar al inicio en lista vacía', lista, [A]);

lista = new ListaEnlazada();
A = crearAtencion('A');
const B = crearAtencion('B');
lista.agregarAlFinal(A);
lista.agregarAlInicio(B);
verificarLista('Agregar al inicio con un nodo', lista, [B, A]);

lista = new ListaEnlazada();
const A2 = crearAtencion('A');
const B2 = crearAtencion('B');
const C2 = crearAtencion('C');
lista.agregarAlFinal(A2);
lista.agregarAlFinal(B2);
lista.agregarAlInicio(C2);
verificarLista('Agregar al inicio con varios nodos', lista, [C2, A2, B2]);

lista = new ListaEnlazada();
const A3 = crearAtencion('A');
lista.agregarAlFinal(A3);
verificarLista('Agregar al final en lista vacía', lista, [A3]);

lista = new ListaEnlazada();
const A4 = crearAtencion('A');
const B4 = crearAtencion('B');
lista.agregarAlFinal(A4);
lista.agregarAlFinal(B4);
verificarLista('Agregar al final con un nodo previo', lista, [A4, B4]);

lista = new ListaEnlazada();
const A5 = crearAtencion('A');
const B5 = crearAtencion('B');
const C5 = crearAtencion('C');
lista.agregarAlFinal(A5);
lista.agregarAlFinal(B5);
lista.agregarAlFinal(C5);
verificarLista('Agregar al final con varios nodos', lista, [A5, B5, C5]);
