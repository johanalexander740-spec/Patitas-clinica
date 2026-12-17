const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }


    agregarAlInicio(dato) {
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


    obtenerTamanio() {
        return this.tamanio;
    }

    totalTamanio() {
        return this.tamanio;
    }

    buscar(condicion) {
        let nodoActual = this.cabeza;
        while (nodoActual !== null) {
            if (condicion(nodoActual.dato)) {
                return nodoActual.dato;
            }
            nodoActual = nodoActual.siguiente;
        }

        return null;

    }

    insertarDespuesDe(condicion, dato) {
        let nodoActual = this.cabeza;
        while (nodoActual !== null) {
            if (condicion(nodoActual.dato)) {
                const nuevoNodo = new Nodo(dato);
                nuevoNodo.siguiente = nodoActual.siguiente;
                nodoActual.siguiente = nuevoNodo;

                if (nodoActual === this.cola) {
                    this.cola = nuevoNodo;
                }

                this.tamanio++;
                return true;
            }
            nodoActual = nodoActual.siguiente;
        }
        return false;
    }

    eliminar(condicion) {
        if (this.cabeza === null) {
            return null;
        }

        let nodoAnterior = null;
        let nodoActual = this.cabeza;

        while (nodoActual !== null) {
            if (condicion(nodoActual.dato)) {
                if (nodoAnterior === null) {
                    this.cabeza = nodoActual.siguiente;
                } else {
                    nodoAnterior.siguiente = nodoActual.siguiente;
                }

                if (nodoActual === this.cola) {
                    this.cola = nodoAnterior;
                }

                if (this.tamanio === 1) {
                    this.cabeza = null;
                    this.cola = null;
                } else if (nodoActual === this.cola) {
                    this.cola.siguiente = null;
                }

                this.tamanio--;
                return nodoActual.dato;
            }

            nodoAnterior = nodoActual;
            nodoActual = nodoActual.siguiente;
        }

        return null;
    }

}








module.exports = ListaEnlazada;
