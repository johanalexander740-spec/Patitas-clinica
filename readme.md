# Patitas Clínica

Este proyecto guarda el historial de atenciones de las mascotas de una clínica veterinaria. Está hecho con Node.js y no usa librerías externas.

## Cómo ejecutarlo

Desde la carpeta del proyecto, ejecuta:

```bash
node src/reporte.js
```

El programa muestra las atenciones de Lola, Toby y Mía, cuántas tiene cada mascota, el costo total y si hay alguna vacunación registrada.

Para ejecutar la simulación de la mañana:

```bash
node src/simulacion.js
```

En la simulación llegan pacientes normales y urgencias. Se atienden las urgencias primero y se muestra cómo corregir una atención usando deshacer.

La simulación registra cada atención terminada con `Editor`. Para demostrar la
corrección, registra inicialmente la atención de Toby en Lola, deshace esa acción
y la vuelve a guardar en Toby. Al cierre crea una atención en cada una de las
siete mascotas atendidas y no deja pacientes pendientes.

Para ejecutar las pruebas:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/listaCasosBorde.js
node pruebas/pila.js
node pruebas/editor.js
node pruebas/cola.js
node pruebas/recepcion.js
node pruebas/simulacion.js
```

## Estructuras del proyecto

- `Nodo`: guarda una atención y una referencia al siguiente nodo.
- `ListaEnlazada`: permite guardar y recorrer las atenciones.
- `RegistroClinico`: organiza las listas de atenciones por nombre de mascota.
- `Cola`: organiza los pacientes por orden de llegada.
- `SalaEspera`: tiene una fila normal y otra de urgencias.
- `Recepcion`: coordina las consultas generales y las urgencias.
- `Pila`: guarda acciones que se pueden deshacer o rehacer.
- `Editor`: usa las pilas para corregir cambios en los historiales.
- `src/reporte.js`: agrega los datos de ejemplo y muestra el reporte.
- `src/simulacion.js`: muestra una mañana de atención en la clínica.

## Cola de espera - FIFO

La cola guarda una referencia al `frente` y al `final`. Los turnos entran por el final
y salen por el frente, por lo que conserva el orden de llegada:

```text
frente -> Turno A -> Turno B -> Turno C -> final
```

- `encolar`: O(1), agrega el turno al final.
- `desencolar`: O(1), avanza el frente y limpia ambos extremos si queda vacía.
- `verFrente`: O(1).
- `estaVacia`: O(1).
- `tamanio` y `obtenerTamanio`: O(1).

### Medición con 100.000 turnos

Ejecutada en este equipo con `node pruebas/cola.js`:

| Implementación | Encolar | Desencolar |
|---|---:|---:|
| Cola con nodos | 127,908 ms | 9,236 ms |
| Arreglo con `push` y `shift` | 9,816 ms | 3306,616 ms |

`push` fue rápido, pero `shift` tuvo que desplazar 99.999 elementos en cada operación.
Por eso el nodo con referencias al frente y al final es adecuado para una cola clínica:
encolar y desencolar crecen de forma constante sin depender del tamaño de la fila.

## Pila y editor - deshacer y rehacer

`Pila` almacena acciones con una referencia al tope y las operaciones son O(1).
`Editor` guarda cambios de agregar y eliminar en la pila de deshacer. Cada deshacer
mueve la acción a la pila de rehacer; una acción nueva limpia el rehacer.

Las eliminaciones guardan el índice original. Al deshacer una eliminación se inserta
el dato en esa posición; al rehacer se elimina nuevamente desde el mismo índice.