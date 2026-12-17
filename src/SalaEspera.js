const Cola = require('./Cola');

class SalaEspera {
    constructor() {
        this.filaNormal = new Cola();
        this.filaUrgencias = new Cola();
    }

    llegarPaciente(paciente, esUrgencia = false) {
        const fila = esUrgencia ? this.filaUrgencias : this.filaNormal;
        fila.encolar(paciente);
    }

    llamarSiguiente() {
        if (!this.filaUrgencias.estaVacia()) {
            return this.filaUrgencias.desencolar();
        }

        return this.filaNormal.desencolar();
    }

    verProximo() {
        if (!this.filaUrgencias.estaVacia()) {
            return this.filaUrgencias.verFrente();
        }

        return this.filaNormal.verFrente();
    }

    estadoSala() {
        const urgencias = this.filaUrgencias.obtenerTamanio();
        const normales = this.filaNormal.obtenerTamanio();

        return {
            urgencias,
            normales,
            total: urgencias + normales,
            proximo: this.verProximo()
        };
    }
}

module.exports = SalaEspera;
