const Cola = require('../src/Cola');
const SalaEspera = require('../src/SalaEspera');

function verificar(nombre, condicion) {
    if (!condicion) {
        throw new Error(`Fallo: ${nombre}`);
    }
    console.log(`OK: ${nombre}`);
}

const vacia = new Cola();
verificar(
    'La cola empieza vacía',
    vacia.estaVacia() &&
        vacia.frente === null &&
        vacia.final === null &&
        vacia.obtenerTamanio() === 0
);
verificar(
    'Desencolar una cola vacía devuelve null',
    vacia.desencolar() === null &&
        vacia.frente === null &&
        vacia.final === null &&
        vacia.obtenerTamanio() === 0
);

const unica = new Cola();
unica.encolar('A');
verificar(
    'Encolar un elemento deja frente y final en el mismo nodo',
    unica.frente === unica.final &&
        unica.verFrente() === 'A' &&
        unica.obtenerTamanio() === 1
);
verificar(
    'Desencolar el único elemento vacía y limpia los punteros',
    unica.desencolar() === 'A' &&
        unica.estaVacia() &&
        unica.frente === null &&
        unica.final === null &&
        unica.obtenerTamanio() === 0
);

const fifo = new Cola();
fifo.encolar('A');
fifo.encolar('B');
fifo.encolar('C');
verificar(
    'La cola conserva el orden FIFO',
    fifo.desencolar() === 'A' &&
        fifo.verFrente() === 'B' &&
        fifo.desencolar() === 'B' &&
        fifo.desencolar() === 'C' &&
        fifo.estaVacia() &&
        fifo.frente === null &&
        fifo.final === null &&
        fifo.obtenerTamanio() === 0
);

const sala = new SalaEspera();
verificar(
    'La sala vacía no tiene pacientes',
    sala.verProximo() === null &&
        sala.llamarSiguiente() === null &&
        sala.estadoSala().total === 0
);

sala.llegarPaciente('Normal 1');
sala.llegarPaciente('Normal 2');
sala.llegarPaciente('Urgencia 1', true);
sala.llegarPaciente('Urgencia 2', true);
verificar(
    'El estado muestra los pacientes y la urgencia primero',
    sala.estadoSala().urgencias === 2 &&
        sala.estadoSala().normales === 2 &&
        sala.estadoSala().total === 4 &&
        sala.verProximo() === 'Urgencia 1'
);
verificar(
    'Se atienden primero urgencias manteniendo su orden',
    sala.llamarSiguiente() === 'Urgencia 1' &&
        sala.llamarSiguiente() === 'Urgencia 2'
);
verificar(
    'Después se atienden los turnos normales en orden',
    sala.llamarSiguiente() === 'Normal 1' &&
        sala.llamarSiguiente() === 'Normal 2' &&
        sala.llamarSiguiente() === null &&
        sala.estadoSala().total === 0
);

const CANTIDAD_BENCHMARK = 100000;

function medirMilisegundos(callback) {
    const inicio = process.hrtime.bigint();
    callback();
    const fin = process.hrtime.bigint();
    return Number(fin - inicio) / 1000000;
}

const colaNodos = new Cola();
const tiempoEncolarNodos = medirMilisegundos(() => {
    for (let i = 0; i < CANTIDAD_BENCHMARK; i++) {
        colaNodos.encolar({ id: i });
    }
});
const tiempoDesencolarNodos = medirMilisegundos(() => {
    for (let i = 0; i < CANTIDAD_BENCHMARK; i++) {
        colaNodos.desencolar();
    }
});

const colaArreglo = [];
const tiempoEncolarArreglo = medirMilisegundos(() => {
    for (let i = 0; i < CANTIDAD_BENCHMARK; i++) {
        colaArreglo.push({ id: i });
    }
});
const tiempoDesencolarArreglo = medirMilisegundos(() => {
    for (let i = 0; i < CANTIDAD_BENCHMARK; i++) {
        colaArreglo.shift();
    }
});

verificar(
    'Los 100.000 turnos terminan vacíos en ambas implementaciones',
    colaNodos.estaVacia() &&
        colaNodos.obtenerTamanio() === 0 &&
        colaNodos.tamanio() === 0 &&
        colaArreglo.length === 0
);

console.log('\nMedición de 100.000 turnos');
console.log(`Cola con nodos - encolar: ${tiempoEncolarNodos.toFixed(3)} ms`);
console.log(`Cola con nodos - desencolar: ${tiempoDesencolarNodos.toFixed(3)} ms`);
console.log(`Arreglo con push/shift - encolar: ${tiempoEncolarArreglo.toFixed(3)} ms`);
console.log(`Arreglo con push/shift - desencolar: ${tiempoDesencolarArreglo.toFixed(3)} ms`);
