const Recepcion = require('./Recepcion');

const recepcion = new Recepcion();
const DURACION_ATENCION = 20;

const llegadas = [
    { nombre: 'Toby', tipo: 'general', llegada: 480 },
    { nombre: 'Max', tipo: 'general', llegada: 485 },
    { nombre: 'Luna', tipo: 'urgencia', llegada: 490 },
    { nombre: 'Simón', tipo: 'general', llegada: 500 },
    { nombre: 'Kira', tipo: 'urgencia', llegada: 505 },
    { nombre: 'Nala', tipo: 'general', llegada: 520 },
    { nombre: 'Rocky', tipo: 'urgencia', llegada: 540 }
];

function formatearHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const resto = minutos % 60;
    return `${String(horas).padStart(2, '0')}:${String(resto).padStart(2, '0')}`;
}

console.log('Simulación de la mañana - consultorio de 20 minutos');
console.log('Orden | Mascota | Tipo | Llegada | Inicio | Espera');

let reloj = 480;
let siguienteLlegada = 0;
let orden = 0;
const reporte = [];

while (orden < llegadas.length || siguienteLlegada < llegadas.length ||
    recepcion.estadoRecepcion().total > 0) {
    while (siguienteLlegada < llegadas.length &&
        llegadas[siguienteLlegada].llegada <= reloj) {
        const turno = llegadas[siguienteLlegada];
        recepcion.registrarLlegada(turno, turno.tipo);
        siguienteLlegada++;
    }

    if (recepcion.estadoRecepcion().total === 0) {
        if (siguienteLlegada < llegadas.length) {
            reloj = llegadas[siguienteLlegada].llegada;
            continue;
        }
        break;
    }

    const turno = recepcion.llamarSiguiente();
    const inicio = reloj;
    const espera = inicio - turno.llegada;
    orden++;

    reporte.push({
        orden,
        nombre: turno.nombre,
        tipo: turno.tipo,
        llegada: turno.llegada,
        inicio,
        espera
    });

    console.log(
        `${orden} | ${turno.nombre} | ${turno.tipo} | ` +
        `${formatearHora(turno.llegada)} | ${formatearHora(inicio)} | ${espera} min`
    );

    reloj += DURACION_ATENCION;
}

const urgencias = reporte.filter(turno => turno.tipo === 'urgencia');
const consultas = reporte.filter(turno => turno.tipo === 'general');
const promedioUrgencias = urgencias.length === 0
    ? 0
    : urgencias.reduce((total, turno) => total + turno.espera, 0) / urgencias.length;
const promedioConsultas = consultas.length === 0
    ? 0
    : consultas.reduce((total, turno) => total + turno.espera, 0) / consultas.length;

console.log('\nResumen');
console.log(`Pacientes atendidos: ${reporte.length}`);
console.log(`Espera promedio urgencias: ${promedioUrgencias.toFixed(2)} minutos`);
console.log(`Espera promedio consultas generales: ${promedioConsultas.toFixed(2)} minutos`);
console.log(`Pacientes pendientes: ${recepcion.estadoRecepcion().total}`);
