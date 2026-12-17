const Cola = require('./Cola');

class Recepcion {
    constructor() {
        this.filaUrgencias = new Cola();
        this.filaConsultas = new Cola();
    }

    registrarLlegada(turno, tipo = 'general') {
        const fila = tipo === 'urgencia'
            ? this.filaUrgencias
            : this.filaConsultas;

        fila.encolar(turno);
    }

    llamarSiguiente() {
        if (!this.filaUrgencias.estaVacia()) {
            return this.filaUrgencias.desencolar();
        }

        if (!this.filaConsultas.estaVacia()) {
            return this.filaConsultas.desencolar();
        }

        return null;
    }

    verProximo() {
        if (!this.filaUrgencias.estaVacia()) {
            return this.filaUrgencias.verFrente();
        }

        return this.filaConsultas.verFrente();
    }

    estadoRecepcion() {
        const urgencias = this.filaUrgencias.obtenerTamanio();
        const consultas = this.filaConsultas.obtenerTamanio();

        return {
            urgencias,
            consultas,
            total: urgencias + consultas,
            proximo: this.verProximo()
        };
    }
}

module.exports = Recepcion;
