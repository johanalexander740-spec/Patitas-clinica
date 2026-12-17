const Pila = require('./Pila');
const RegistroClinico = require('./RegistroClinico');

class Editor {
    constructor(registro = new RegistroClinico()) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);
        const historial = this.registro.obtenerHistorial(mascota);

        this.pilaDeshacer.apilar({
            tipo: 'agregar',
            mascota,
            atencion,
            indice: historial.obtenerTamanio() - 1
        });
        this._vaciarRehacer();
        return atencion;
    }

    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);
        if (historial === null) {
            return null;
        }

        let indice = -1;
        let posicion = 0;
        historial.recorrer(atencion => {
            if (indice === -1 && condicion(atencion)) {
                indice = posicion;
            }
            posicion++;
        });

        if (indice === -1) {
            return null;
        }

        const resultado = this._eliminarEnIndice(historial, indice);
        if (!resultado.encontrado) {
            return null;
        }

        this.pilaDeshacer.apilar({
            tipo: 'eliminar',
            mascota,
            atencion: resultado.dato,
            indice
        });
        this._vaciarRehacer();
        return resultado.dato;
    }

    deshacer() {
        const accion = this.pilaDeshacer.desapilar();
        if (accion === null) {
            return false;
        }

        try {
            this._revertir(accion);
        } catch (error) {
            this.pilaDeshacer.apilar(accion);
            throw error;
        }

        this.pilaRehacer.apilar(accion);
        return true;
    }

    rehacer() {
        const accion = this.pilaRehacer.desapilar();
        if (accion === null) {
            return false;
        }

        try {
            this._reaplicar(accion);
        } catch (error) {
            this.pilaRehacer.apilar(accion);
            throw error;
        }

        this.pilaDeshacer.apilar(accion);
        return true;
    }

    _revertir(accion) {
        const historial = this.registro.obtenerHistorial(accion.mascota);
        if (historial === null) {
            throw new Error(`No existe el historial de ${accion.mascota}.`);
        }

        if (accion.tipo === 'agregar') {
            const resultado = this._eliminarEnIndice(
                historial,
                accion.indice,
                accion.atencion
            );
            if (!resultado.encontrado) {
                throw new Error('No se pudo deshacer la atención agregada.');
            }
            return;
        }

        if (accion.tipo === 'eliminar') {
            this._insertarEnIndice(historial, accion.indice, accion.atencion);
            return;
        }

        throw new Error(`Acción desconocida: ${accion.tipo}.`);
    }

    _reaplicar(accion) {
        const historial = this.registro.obtenerHistorial(accion.mascota);
        if (historial === null) {
            throw new Error(`No existe el historial de ${accion.mascota}.`);
        }

        if (accion.tipo === 'agregar') {
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
            accion.indice = historial.obtenerTamanio() - 1;
            return;
        }

        if (accion.tipo === 'eliminar') {
            const resultado = this._eliminarEnIndice(
                historial,
                accion.indice,
                accion.atencion
            );
            if (!resultado.encontrado) {
                throw new Error('No se pudo rehacer la atención eliminada.');
            }
            return;
        }

        throw new Error(`Acción desconocida: ${accion.tipo}.`);
    }

    _eliminarEnIndice(historial, indice, datoEsperado) {
        if (indice < 0 || indice >= historial.obtenerTamanio()) {
            return { encontrado: false, dato: null };
        }

        let nodo = historial.cabeza;
        for (let posicion = 0; posicion < indice; posicion++) {
            nodo = nodo.siguiente;
        }
        if (arguments.length >= 3 && nodo.dato !== datoEsperado) {
            return { encontrado: false, dato: null };
        }

        let posicion = 0;
        const dato = historial.eliminar(() => posicion++ === indice);
        return { encontrado: true, dato };
    }

    _insertarEnIndice(historial, indice, dato) {
        if (indice < 0 || indice > historial.obtenerTamanio()) {
            throw new Error('La posición guardada ya no existe en el historial.');
        }

        if (indice === 0) {
            historial.agregarAlInicio(dato);
            return;
        }

        let posicion = 0;
        const insertado = historial.insertarDespuesDe(
            () => posicion++ === indice - 1,
            dato
        );
        if (!insertado) {
            throw new Error('No se pudo restaurar la atención eliminada.');
        }
    }

    _vaciarRehacer() {
        while (!this.pilaRehacer.estaVacia()) {
            this.pilaRehacer.desapilar();
        }
    }
}

module.exports = Editor;
