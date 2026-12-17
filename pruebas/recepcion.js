const Recepcion = require('../src/Recepcion');

function verificar(nombre, condicion) {
    if (!condicion) {
        throw new Error(`Fallo: ${nombre}`);
    }
    console.log(`OK: ${nombre}`);
}

const recepcion = new Recepcion();
verificar(
    'La recepción empieza vacía',
    recepcion.estadoRecepcion().total === 0 &&
        recepcion.llamarSiguiente() === null &&
        recepcion.verProximo() === null
);

recepcion.registrarLlegada({ nombre: 'Toby' }, 'general');
recepcion.registrarLlegada({ nombre: 'Max' }, 'general');
recepcion.registrarLlegada({ nombre: 'Luna' }, 'urgencia');
recepcion.registrarLlegada({ nombre: 'Simón' }, 'general');

verificar(
    'La urgencia tiene prioridad sobre las consultas generales',
    recepcion.estadoRecepcion().urgencias === 1 &&
        recepcion.estadoRecepcion().consultas === 3 &&
        recepcion.verProximo().nombre === 'Luna'
);

verificar(
    'Las urgencias mantienen FIFO',
    recepcion.llamarSiguiente().nombre === 'Luna' &&
        recepcion.llamarSiguiente().nombre === 'Toby'
);

verificar(
    'Las consultas generales mantienen FIFO',
    recepcion.llamarSiguiente().nombre === 'Max' &&
        recepcion.llamarSiguiente().nombre === 'Simón'
);

verificar(
    'Desencolar una recepción vacía devuelve null',
    recepcion.llamarSiguiente() === null &&
        recepcion.estadoRecepcion().total === 0
);
