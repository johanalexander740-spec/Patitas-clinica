const SalaEspera = require('./SalaEspera');
const RegistroClinico = require('./RegistroClinico');
const Editor = require('./Editor');

const sala = new SalaEspera();
const registro = new RegistroClinico();
const editor = new Editor(registro);
const pacientesAtendidos = [];

const pacientes = [
    { nombre: 'Toby', motivo: 'Control por cojera', veterinario: 'Dr. Gómez', costo: 60000 },
    { nombre: 'Lola', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 },
    { nombre: 'Mía', motivo: 'Control general', veterinario: 'Dra. Ríos', costo: 40000 }
];

console.log('Llegan pacientes a Patitas.');
sala.llegarPaciente(pacientes[0]);
console.log('Llegó Toby: turno normal.');
sala.llegarPaciente(pacientes[1], true);
console.log('Llegó Lola: urgencia.');
sala.llegarPaciente(pacientes[2]);
console.log('Llegó Mía: turno normal.');

console.log(`Pacientes en espera: ${sala.estadoSala().total}`);

let paciente;
while ((paciente = sala.llamarSiguiente()) !== null) {
    console.log(`\nSe atiende a ${paciente.nombre}.`);

    if (paciente.nombre === 'Lola') {
        const atencionIncorrecta = {
            fecha: '17/12',
            motivo: 'Vacunación anula',
            veterinario: paciente.veterinario,
            costo: paciente.costo
        };
        editor.agregar(paciente.nombre, atencionIncorrecta);
        console.log('Se digitó mal el motivo de la atención.');

        editor.deshacer();
        console.log('Se deshizo el dato incorrecto.');

        const atencionCorregida = {
            fecha: '17/12',
            motivo: paciente.motivo,
            veterinario: paciente.veterinario,
            costo: paciente.costo
        };
        editor.agregar(paciente.nombre, atencionCorregida);
        console.log('Se guardó el motivo corregido.');
        console.log(`¿Se puede rehacer el dato incorrecto?: ${editor.rehacer()}`);
    } else {
        editor.agregar(paciente.nombre, {
            fecha: '17/12',
            motivo: paciente.motivo,
            veterinario: paciente.veterinario,
            costo: paciente.costo
        });
    }

    pacientesAtendidos.push(paciente.nombre);
}

console.log('\nResumen de la mañana');
console.log(`Pacientes atendidos: ${pacientesAtendidos.join(', ')}`);
console.log(`Pacientes pendientes: ${sala.estadoSala().total}`);

registro.historiales.forEach((historial, mascota) => {
    let costoTotal = 0;
    console.log(`\nHistorial de ${mascota}:`);
    historial.recorrer(atencion => {
        console.log(
            `${atencion.fecha} | ${atencion.motivo} | ` +
            `${atencion.veterinario} | $${atencion.costo}`
        );
        costoTotal += atencion.costo;
    });
    console.log(`Atenciones: ${historial.obtenerTamanio()}`);
    console.log(`Costo total: $${costoTotal}`);
});
