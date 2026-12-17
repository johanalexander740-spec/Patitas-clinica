const Nodo = require('../src/Nodo');

const n1 = new Nodo({ fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
const n2 = new Nodo({ fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 });
const n3 = new Nodo({ fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 });

n1.siguiente = n2;
n2.siguiente = n3;
const cabeza = n1;

let actual = cabeza;
let costoTotal = 0;

while (actual !== null) {
    console.log(`${actual.dato.fecha}  | ${actual.dato.motivo} | ${actual.dato.veterinario} | ${actual.dato.costo}`);
    costoTotal += actual.dato.costo;
    actual = actual.siguiente;
}
console.log(`Costo Total: $${costoTotal}`);

