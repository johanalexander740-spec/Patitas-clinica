# Patitas Clínica

Este proyecto guarda el historial de atenciones de las mascotas de una clínica veterinaria. Está hecho con Node.js y no usa librerías externas.

## Cómo ejecutarlo

Desde la carpeta del proyecto, ejecuta:

```bash
node src/reporte.js
```

El programa muestra las atenciones de Lola, Toby y Mía, cuántas tiene cada mascota, el costo total y si hay alguna vacunación registrada.

Para ejecutar las pruebas:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/listaCasosBorde.js
```

## Estructuras del proyecto

- `Nodo`: guarda una atención y una referencia al siguiente nodo.
- `ListaEnlazada`: permite guardar y recorrer las atenciones.
- `RegistroClinico`: organiza las listas de atenciones por nombre de mascota.
- `src/reporte.js`: agrega los datos de ejemplo y muestra el reporte.