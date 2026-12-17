const Editor = require('../src/Editor');

function acciones(pila) {
    const resultado = [];
    let nodo = pila.tope;
    while (nodo !== null) {
        resultado.push(`${nodo.dato.tipo} ${nodo.dato.atencion.id}`);
        nodo = nodo.siguiente;
    }
    return resultado;
}

function verificarPaso(editor, historialEsperado, deshacerEsperado, rehacerEsperado, nombre) {
    const historial = editor.registro.obtenerHistorial('Lola');
    const datos = historial === null
        ? []
        : historial.aArreglo().map(atencion => atencion.id);

    const deshacer = acciones(editor.pilaDeshacer);
    const rehacer = acciones(editor.pilaRehacer);
    if (
        datos.join(',') !== historialEsperado.join(',') ||
        deshacer.join('|') !== deshacerEsperado.join('|') ||
        rehacer.join('|') !== rehacerEsperado.join('|')
    ) {
        throw new Error(`Fallo en ${nombre}`);
    }
    console.log(`OK: ${nombre}`);
}

const editorVacio = new Editor();
if (editorVacio.deshacer() !== false || editorVacio.rehacer() !== false) {
    throw new Error('Deshacer y rehacer sin acciones deben dejar todo igual.');
}
console.log('OK: Deshacer y rehacer vacíos no lanzan errores');

const editor = new Editor();
const atencionA = { id: 'A', motivo: 'Atención A', costo: 10 };
const atencionB = { id: 'B', motivo: 'Atención B', costo: 20 };
const atencionC = { id: 'C', motivo: 'Atención C', costo: 30 };

editor.agregar('Lola', atencionA);
verificarPaso(
    editor,
    ['A'],
    ['agregar A'],
    [],
    'Paso 1: agregar A'
);

editor.agregar('Lola', atencionB);
verificarPaso(
    editor,
    ['A', 'B'],
    ['agregar B', 'agregar A'],
    [],
    'Paso 2: agregar B'
);

editor.eliminar('Lola', atencion => atencion.id === 'A');
verificarPaso(
    editor,
    ['B'],
    ['eliminar A', 'agregar B', 'agregar A'],
    [],
    'Paso 3: eliminar A'
);

editor.deshacer();
verificarPaso(
    editor,
    ['A', 'B'],
    ['agregar B', 'agregar A'],
    ['eliminar A'],
    'Paso 4: deshacer'
);

editor.deshacer();
verificarPaso(
    editor,
    ['A'],
    ['agregar A'],
    ['agregar B', 'eliminar A'],
    'Paso 5: deshacer'
);

editor.rehacer();
verificarPaso(
    editor,
    ['A', 'B'],
    ['agregar B', 'agregar A'],
    ['eliminar A'],
    'Paso 6: rehacer'
);

editor.agregar('Lola', atencionC);
verificarPaso(
    editor,
    ['A', 'B', 'C'],
    ['agregar C', 'agregar B', 'agregar A'],
    [],
    'Paso 7: agregar C limpia rehacer'
);

editor.rehacer();
verificarPaso(
    editor,
    ['A', 'B', 'C'],
    ['agregar C', 'agregar B', 'agregar A'],
    [],
    'Paso 8: rehacer vacío no cambia el historial'
);

const posiciones = new Editor();
posiciones.agregar('Mía', { id: 'X' });
posiciones.agregar('Mía', { id: 'Y' });
posiciones.agregar('Mía', { id: 'Z' });

posiciones.eliminar('Mía', atencion => atencion.id === 'Y');
verificarPasoAvanzado(
    posiciones,
    'Mía',
    ['X', 'Z'],
    'Eliminar una atención intermedia conserva el orden'
);

posiciones.deshacer();
verificarPasoAvanzado(
    posiciones,
    'Mía',
    ['X', 'Y', 'Z'],
    'Deshacer una eliminación intermedia restaura la posición'
);

posiciones.rehacer();
verificarPasoAvanzado(
    posiciones,
    'Mía',
    ['X', 'Z'],
    'Rehacer elimina otra vez la atención intermedia'
);

posiciones.deshacer();
posiciones.eliminar('Mía', atencion => atencion.id === 'X');
posiciones.deshacer();
verificarPasoAvanzado(
    posiciones,
    'Mía',
    ['X', 'Y', 'Z'],
    'Deshacer elimina la cabeza y restaura el primer dato'
);

posiciones.rehacer();
verificarPasoAvanzado(
    posiciones,
    'Mía',
    ['Y', 'Z'],
    'Rehacer vuelve a eliminar la cabeza'
);

function verificarPasoAvanzado(editorAvanzado, mascota, idsEsperados, nombre) {
    const historial = editorAvanzado.registro.obtenerHistorial(mascota);
    const ids = historial.aArreglo().map(atencion => atencion.id);

    if (ids.join(',') !== idsEsperados.join(',')) {
        throw new Error(`Fallo en ${nombre}`);
    }
    console.log(`OK: ${nombre}`);
}
