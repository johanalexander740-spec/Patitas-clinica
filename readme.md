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

Para ejecutar las pruebas:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/listaCasosBorde.js
node pruebas/pila.js
node pruebas/editor.js
node pruebas/cola.js
```

## Estructuras del proyecto

- `Nodo`: guarda una atención y una referencia al siguiente nodo.
- `ListaEnlazada`: permite guardar y recorrer las atenciones.
- `RegistroClinico`: organiza las listas de atenciones por nombre de mascota.
- `Cola`: organiza los pacientes por orden de llegada.
- `SalaEspera`: tiene una fila normal y otra de urgencias.
- `Pila`: guarda acciones que se pueden deshacer o rehacer.
- `Editor`: usa las pilas para corregir cambios en los historiales.
- `src/reporte.js`: agrega los datos de ejemplo y muestra el reporte.
- `src/simulacion.js`: muestra una mañana de atención en la clínica.