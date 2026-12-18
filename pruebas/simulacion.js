const { execFileSync } = require('child_process');
const path = require('path');

function verificar(nombre, condicion) {
    if (!condicion) {
        throw new Error(`Fallo: ${nombre}`);
    }
    console.log(`OK: ${nombre}`);
}

const raiz = path.resolve(__dirname, '..');
const salida = execFileSync(process.execPath, ['src/simulacion.js'], {
    cwd: raiz,
    encoding: 'utf8'
});

verificar(
    'La simulación registra la corrección con deshacer',
    salida.includes('Atención de Toby registrada por error en Lola y deshecha')
);
verificar(
    'La simulación atiende siete turnos',
    salida.includes('Pacientes atendidos: 7')
);
verificar(
    'La simulación deja cero pacientes pendientes',
    salida.includes('Pacientes pendientes: 0')
);
verificar(
    'La simulación deja siete atenciones finales',
    salida.includes('Atenciones registradas: 7')
);
