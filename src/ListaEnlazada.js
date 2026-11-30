const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }


    agregarAlinicio(dato) {
        const nuevoNodo = new Nodo(dato);
        if (this.cabeza === null) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            nuevoNodo.siguiente = this.cabeza;
            this.cabeza = nuevoNodo;
        }
        this.tamanio++;
    }


    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);
        if (this.cabeza === null) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }
        this.tamanio++;
    }


    recorrer(callback) {
        let posicionActual = this.cabeza;
        while (posicionActual !== null) {
            callback(posicionActual.dato);
            posicionActual = posicionActual.siguiente;
        }
    }

    aArreglo() {
        const resultado = [];
        this.recorrer(dato => {
            resultado.push(dato);
        });
        return resultado;
    }


    estaVacia() {
        return this.cabeza === null && this.tamanio === 0;
    }


    totalTamanio() {
        return this.tamanio;
    }
}

module.exports = ListaEnlazada;
