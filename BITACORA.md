# Patitas-clinica
Aprendizaje de Nodos y la diferencia de arrays con una clínica veterinaria

# Min reto 1 
Crear el proyecto y representar atenciones clínicas como nodos enlazados manualmente, recorriéndolos de principio a fin.

# Pasos
1. Cree el nodo con su configuracion en Nodo, para que luego en nodos se pueda llamar la configuracion (tengo entendido que asi funciona esto).

2. Luego se crean los objetos con los datos del moodle, esos objetos adoptan la configuracion del class Nodo creado en Nodo.

3. Enlace los nodos n1, n2 y n3 de manera manual y luego construi el while que lee cada dato de cada objeto para luego sumarlo a la constante let costoTotal y lo suma con el dato.costo de todos los objetos.

4. Asi luego muestra en el console.log  muestra el costo total de todas las intervenciones de la gata Lola y en orden cronologico sus atenciones.

# Lo que aprendi

Entendi que cada nodo da null por defecto si no se le asigna un nodo contiguo, al terminar en null finaliza el recorrido de los nodos.

El head se llama asi mismo y es el que permite hacer el recorrido de los nodos, sin el no se podria empezar la lectura de los nodos.

en Nodo.js creamos la estructura, y se deja .siguiente = null, para que en nodos podamos asignarle el nodo que queramos y que sigue en la secuencia.


# Paso 6

Antes tenía cabeza -> N1 -> N2 -> N3 -> null.

Para probar qué pasa cuando se pierde un enlace, cambié el siguiente de N1 a null. El recorrido quedó cabeza -> N1 -> null. N2 y N3 todavía están enlazados entre ellos, pero ya no se pueden alcanzar empezando desde cabeza.

El recorrido solo muestra N1 y se detiene al llegar a null. Aprendí que si se pierde un enlace, los nodos que vienen después dejan de aparecer en el recorrido.


## Minireto 2

Enlazar nodos a mano funcionó, pero nadie en Patitas lo haría así. El sistema necesita una estructura que agregue atenciones nuevas al final del historial en un instante, sin importar cuántas tenga ya, y que permita registrar al inicio las atenciones antiguas que se están digitalizando desde papel.

# Objetivo

Implementar una lista enlazada con referencias a cabeza y cola, inserción al inicio y al final en tiempo constante y recorrido.

# Inserciones al inicio y al final

Cuando la lista está vacía y agrego A al inicio, queda cabeza y cola -> A -> null.

Cuando ya hay un nodo A y agrego B al inicio, queda cabeza -> B -> A -> null. La cola sigue siendo A.

Cuando hay varios nodos A -> B y agrego C al inicio, queda cabeza -> C -> A -> B -> null. La cola sigue siendo B.

Si agrego A al final de una lista vacía, cabeza y cola -> A -> null.

Si ya hay un nodo A y agrego B al final, queda cabeza -> A -> B -> null. La cola pasa a ser B.

Si ya hay varios nodos A -> B y agrego C al final, queda cabeza -> A -> B -> C -> null. La cola pasa a ser C.

### Complejidad y lo que aprendí

Agregar al inicio y al final tarda O(1), porque solo cambio unas referencias. Recorrer y convertir la lista en arreglo tarda O(n), porque se revisan todos los nodos. Revisar si está vacía y obtener su tamaño tarda O(1).

Aprendí que la cabeza marca el principio y la cola el final. Cuando la lista está vacía, el primer nodo es las dos cosas. En las pruebas revisé la cabeza, la cola, el tamaño y el orden de los datos en los seis casos.

# Minreto 3

Deje a construccion del reto 3 y segui con la construccion del min reto 7 segun ell moodle, se que tenemos una guia nueva en el discord que angelo nos recomendo seguir pero almenos quiero terminar el día 1 con el orden que ya tenia.

En este punto aprendi a reorganizar los nodos para poder insertarlos despues de uno y antes del otro, a la hora de hacerlo estos se tienes que referenciar al siguiente o al anterior y posterior ocupar su posicide no ser asi el nodo quedaria flotando en el espacio sin conexion algunaon.

El recorrer es para que la cabeza pueda recorrer los nodos e didentifcar un dato/valor u objeto que quiera que extraiga y para eso le digo que se detenga cuado encuentre ese elementos.

El arreglo pushea los nuevos valores dentro de la fila de nodos.

El estavacio es para que pueda recorrer los nodos ya que si destecta que la cabeza es null y el tamanio es cero indica que evidentemente esta vacio y tiene que empezar a recorrer los nodos para analizar los datos y total es para que siga en caso de que la lista este vacia.

## Minireto 3: corregir el historial sin romper la cadena

En este reto me tocó arreglar la forma de eliminar datos de la lista enlazada. Al principio lo más confuso fue recordar que cada ubicación necesita cambios distintos para que la cadena no se rompa.

### Cuando elimino el primer nodo

Antes tenía cabeza -> nodo A -> nodo B -> nodo C -> null.

Al eliminar el nodo A cambie la cabeza y ahora quedó cabeza -> nodo B -> nodo C -> null.

Si solo había un nodo, dejé la cabeza y la cola como `null` y el tamaño quedó en cero.

### Cuando elimino un nodo del medio

Antes tenía nodo A -> nodo B -> nodo C.

Después de eliminar el nodo B, hice que nodo A apuntara directamente a nodo C. La cabeza y la cola no cambian.

### Cuando elimino el último nodo

Antes tenía nodo A -> nodo B -> nodo C -> null.

Para eliminar el nodo C recorrí la lista hasta encontrar el nodo B. Luego hice que B apuntara a null. Así, el nodo B se convirtió en la nueva cola.

### Complejidad Big O

- `buscar(condicion)` tarda O(n), porque a veces tengo que revisar todos los nodos.
- `insertarDespuesDe(condicion, dato)` tarda O(n), porque primero debo encontrar el nodo indicado.
- `eliminar(condicion)` tarda O(n), porque puede recorrer la lista desde la cabeza hasta encontrar el dato.

Agregar al final sigue siendo O(1) gracias a la referencia `cola`. Buscar un dato, agregar después de él o eliminarlo sí requiere recorrer.

### Lo que aprendí

- Para eliminar la cola necesito guardar el nodo anterior y cambiar su `siguiente` a `null`.
- Para eliminar la cabeza solo tengo que mover la referencia `cabeza`.
- Si queda un solo nodo y lo elimino, debo limpiar la cabeza y la cola.
- Si el dato no existe, la lista no debe cambiar y `eliminar()` devuelve `null`.
- Cuando elimino un nodo, resto uno al tamaño. Cuando inserto después de la cola, sumo uno y actualizo `cola`.

## Minireto 4: historiales completos

En este reto hice una clase que guarda el historial de cada mascota. Usé un Map para encontrar la mascota por su nombre y una lista enlazada para guardar sus atenciones.

Pude crear los historiales de Lola, Toby y Mía. Después recorrí cada lista para mostrar las atenciones, contar cuántas hay y sumar los costos.

También usé `buscar()` para encontrar si había una vacunación. Lola y Toby sí tienen vacunación. Mía no tiene vacunación registrada y por eso aparece "sin registro".

### Lista enlazada y arreglo

Agregar al final: en la lista enlazada tarda O(1), porque ya sé cuál es el último nodo. En un arreglo normalmente tarda O(1), pero a veces puede tardar O(n) si hay que hacer más espacio.

Agregar al inicio: en la lista enlazada tarda O(1), porque pongo el dato al principio. En un arreglo tarda O(n), porque tengo que mover los otros datos.

Llegar al dato número k: en la lista enlazada tarda O(k), porque avanzo desde el principio hasta encontrarlo. En un arreglo tarda O(1), porque voy directo a esa posición.

Buscar un dato: en las dos estructuras tarda O(n), porque lo tengo que revisar uno por uno.

Quitar el primer dato: en la lista enlazada tarda O(1), porque el segundo queda de primero. En un arreglo tarda O(n), porque tengo que correr los demás datos.

Lo que aprendí fue que la lista enlazada sirve bien para agregar al inicio y al final, pero no es fácil llegar directamente a un dato por su número. El arreglo sí permite acceder rápido por posición.

## Reto de la pila: deshacer y rehacer

Hice la pila con nodos porque así puedo poner y quitar el último dato sin mover los demás. `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio` trabajan en O(1).

Probé esta secuencia con el historial de Lola. En las pilas escribí primero lo que está en el tope:

1. Agregué A. Historial: A. Deshacer: agregar A. Rehacer: vacía.
2. Agregué B. Historial: A -> B. Deshacer: agregar B -> agregar A. Rehacer: vacía.
3. Eliminé A. Historial: B. Deshacer: eliminar A -> agregar B -> agregar A. Rehacer: vacía.
4. Deshice. Historial: A -> B. Deshacer: agregar B -> agregar A. Rehacer: eliminar A.
5. Deshice otra vez. Historial: A. Deshacer: agregar A. Rehacer: agregar B -> eliminar A.
6. Rehice. Historial: A -> B. Deshacer: agregar B -> agregar A. Rehacer: eliminar A.
7. Agregué C. Historial: A -> B -> C. Deshacer: agregar C -> agregar B -> agregar A. Rehacer: vacía.
8. Intenté rehacer. Como no había acciones en esa pila, el historial quedó A -> B -> C.

## Día 2 - MiniReto 5: Cola

Antes de hacer la Cola traté de entender qué hacen `frente` y `final`. `frente` es por donde sale el primero y `final` es donde pongo el nuevo.

Si está vacía, frente y final están en `null`. Cuando pongo A queda frente y final -> A -> null, porque solo hay un paciente.

Si ya está A y llega B, queda frente -> A -> B -> null, y `final` queda en B. Si ya hay A y B y llega C, queda frente -> A -> B -> C -> null, y ahora `final` queda en C.

Cuando saco a alguien, siempre sale el que está al frente. Si tengo frente -> A -> B -> C -> null y saco A, queda frente -> B -> C -> null. El final sigue siendo C.

Si solo había A, frente y final apuntan a A. Cuando saco A, los dos vuelven a `null`, porque ya no hay nadie esperando. Si intento sacar de una cola vacía, no hay ningún dato para devolver.

Para encolar y desencolar no tengo que recorrer la cola. Ya guardo dónde empieza y dónde termina, así que las dos operaciones son O(1). Ver quién está primero, revisar si está vacía y mirar el tamaño también son O(1).

Aprendí que la Cola trabaja por orden de llegada: el primero que entra es el primero que sale. A esto le dicen FIFO. Para las urgencias usé otra cola. Así las urgencias se llaman antes que los turnos normales, pero los pacientes de cada fila siguen saliendo en el orden en que llegaron.

En la prueba llegaron Normal 1 y Normal 2, y después Urgencia 1 y Urgencia 2. Se llamó primero a Urgencia 1, luego a Urgencia 2, después a Normal 1 y al final a Normal 2. Cuando terminó, las dos filas quedaron vacías.

## Día 2 - MiniReto 8: simulación de la mañana

En esta prueba junté las cosas que ya había hecho. La sala guarda a los pacientes en dos colas. La cola de urgencias se revisa primero, y dentro de cada fila se llama a las personas en el orden en que llegaron.

Llegó Toby a la fila normal, después Lola como urgencia y luego Mía a la fila normal. Aunque Toby llegó primero, atendí primero a Lola. Después pasaron Toby y Mía.

También usé el Editor cuando me equivoqué escribiendo la atención de Lola. Primero guardé el dato mal, luego usé deshacer para quitarlo y agregué el dato corregido. Como hice un cambio nuevo, ya no se podía rehacer el dato equivocado.

Al final quedaron las tres atenciones guardadas en los historiales y no quedaron pacientes esperando. Me quedó más claro que la Cola sirve para organizar quién espera, la Pila para deshacer y la lista enlazada para guardar las atenciones.

## Registro de IA - MiniReto 5

### ¿Para qué usé la IA y qué problema tenía?

Necesitaba cerrar el MiniReto 5: medir encolar y desencolar con 100.000 turnos y comprobar
que la cola mantuviera FIFO. También debía dejar un método compatible llamado `tamanio`.

### ¿Qué le pregunté exactamente?

Pedí revisar la implementación existente de `Cola`, agregar el alias de tamaño, ampliar
`pruebas/cola.js` con casos normales y borde y medir nodos frente a arreglo con `push/shift`.

### ¿Cómo comprobé la respuesta?

Ejecuté `node pruebas/cola.js`. Todas las comprobaciones dieron `OK`, incluida la cola
después de los 100.000 turnos. En la última ejecución, encolar con nodos tardó 127,908 ms,
desencolar con nodos 9,236 ms, encolar con arreglo 9,816 ms y desencolar con arreglo
3306,616 ms.

### ¿Qué usé, cambié o descarté?

Usé la estructura existente con referencias `frente` y `final`, que ya garantizaba FIFO.
Agregué `tamanio()` sin reemplazar `obtenerTamanio()`. En las pruebas medí las dos
implementaciones por separado y conservé los tiempos reales. No cambié la complejidad
teórica: en ambos extremos la cola enlazada permanece en O(1); `shift()` del arreglo es
O(n) por operación y hace crecer mucho el costo al desacolar.

### Corrección aplicada a la cola

Al verificar nuevamente `pruebas/cola.js`, la prueba del alias `tamanio()` mostró un error:
`colaNodos.tamanio is not a function`. La causa fue que el constructor guardaba el contador
interno en `this.tamanio = 0`, y esa propiedad tenía el mismo nombre que el método
`tamanio()`. Al quedar el valor numérico 0 en la instancia, ocultaba el método del prototipo.

Para corregirlo cambié el contador interno de la clase por `cantidad`. Ahora `encolar`
incrementa `cantidad`, `desencolar` la disminuye y ambos métodos `obtenerTamanio()` y
`tamanio()` devuelven `cantidad`. También agregué una comprobación con
`colaNodos.tamanio() === 0` después de vaciar los 100.000 turnos.

Ejecuté otra vez `node pruebas/cola.js` y todas las pruebas terminaron con `OK`. Esta
corrección confirmó que una propiedad y un método no pueden compartir el mismo nombre
dentro de la misma instancia; el contador interno debía llamarse distinto.

## MiniReto 6 - Recepción y reloj

Implementé `Recepcion` con dos colas: urgencias y consultas generales. `registrarLlegada`
elige la fila según el tipo, y `llamarSiguiente` revisa primero urgencias. Cada cola conserva
FIFO.

En la simulación inicié el reloj a las 08:00 y un consultorio con atenciones de 20 minutos.
Antes de elegir el siguiente turno incorporé todas las llegadas menores o iguales al reloj,
incluida la llegada exactamente a la hora de liberar el consultorio.

La traza produjo el orden esperado:

| Orden | Mascota | Tipo | Llegada | Inicio | Espera |
|---|---|---|---|---|---:|
| 1 | Toby | General | 08:00 | 08:00 | 0 min |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 10 min |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 15 min |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 0 min |
| 5 | Max | General | 08:05 | 09:20 | 75 min |
| 6 | Simón | General | 08:20 | 09:40 | 80 min |
| 7 | Nala | General | 08:40 | 10:00 | 80 min |

Las urgencias tuvieron 8,33 minutos de espera promedio y las consultas generales 58,75
minutos. Al cierre quedaron cero pacientes pendientes.

## MiniReto 7 - Pila y editor

Comprobé primero los ocho pasos del editor con `node pruebas/editor.js`: agregar A,
agregar B, eliminar A, deshacer dos veces, rehacer, agregar C y intentar rehacer con
la pila vacía. Todos dieron `OK`.

Después añadí casos con eliminación intermedia y eliminación de la cabeza. El editor
guardó el índice de cada eliminación, por eso pudo restaurar el dato exactamente en su
posición al deshacer y volver a eliminarlo al rehacer.

La prueba confirma que:

- Agregar y eliminar registran una acción en deshacer.
- Deshacer mueve la acción a rehacer.
- Rehacer mueve la acción de vuelta a deshacer.
- Una acción nueva vacía rehacer.
- Una petición de deshacer o rehacer sobre una pila vacía devuelve `false` o no cambia
  el historial.

## MiniReto 8 - Integración de recepción, editor e historiales

En la simulación los turnos terminados pasan por `Editor` y se registran en el
historial de su mascota. Para probar la corrección, la atención de Toby se registra
primero por error en Lola. El editor deshace esa acción y elimina el dato incorrecto
antes de agregar la atención al historial de Toby.

La salida muestra las 7 atenciones con su hora, el promedio de espera de urgencias
y consultas generales, los historiales finales y el total de atenciones. Si se llama
al siguiente turno con recepción vacía, devuelve `null` y termina sin error.

Agregué `pruebas/simulacion.js` para comprobar automáticamente la corrección,
los siete turnos atendidos, los cero pacientes pendientes y las siete atenciones
finales.