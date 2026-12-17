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
*N1 -> NULL -> N3 -> NULL*
Lo que sucede en este recorrido de nodos es que al no asignar un nodo despues del primero el ciclo se rompe y termina el recorrido.


## Minireto 2

Enlazar nodos a mano funcionó, pero nadie en Patitas lo haría así. El sistema necesita una estructura que agregue atenciones nuevas al final del historial en un instante, sin importar cuántas tenga ya, y que permita registrar al inicio las atenciones antiguas que se están digitalizando desde papel.

# Objetivo

Implementar una lista enlazada con referencias a cabeza y cola, inserción al inicio y al final en tiempo constante y recorrido.

# Paso 1

Si agrego la lista vacia al inicio el nuevo nodo se convierte tanto en la cabeza
como en la cola

pero si este ya tiene nodos, pues el primer nodo apunra asi mismo y se convierte  en la cabeza y en la cola asi mismo.

Si este ya tiene nodos adentro
* El `nuevoNodo.siguiente` **apunta a** la `cabeza` actual.
* La referencia **cabeza** se mueve para apuntar al `nuevoNodo`.
* La **cola** no se mueve (sigue al final).

Si la lista está vacía El nuevo nodo se convierte tanto en la cabeza como en la cola

Si ya tiene nodos
1. La **cola** **actual** actualiza su propiedad `siguiente` para **apuntar al** `nuevoNodo`.
2. La referencia **cola** se mueve para **apuntar al** `nuevoNodo`.
3. La **cabeza** no se mueve (sigue al inicio).

# Resultados min reto 2

-----Resultados de pruebas nodos----
lista.js:2
Cabeza (debe ser null): null
lista.js:5
Cola (Debe ser null): null
lista.js:6
Tamaño(El resultado total de los tamaños) 0
lista.js:7
¿Está vacía? (debe ser true): true

se mostraron los valores de cada lista, cree objeto y lo agregue a la lista enlazada, luego recorri cada lista y mostre los valores de cada una de ellas. la lista se compone de 3 objetos.

entendi la conexion de nodo y como llamar un nodo a otro nodo, la reasignacion de los nodos con if y que pasa cuando no tienen listas los nodos, que psucede con un nodo head y tail cuando se empieza sin datos y como reasignarlos cuando tenga datos.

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

| Operación | Lista enlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1), porque tengo la referencia cola | O(1), pero puede ser O(n) si tiene que aumentar el espacio |
| Agregar al inicio | O(1), porque cambio cabeza | O(n), porque tengo que correr todos los datos |
| Acceder a la atención número k | O(k), porque debo recorrer desde cabeza | O(1), porque uso la posición |
| Buscar | O(n), porque puede revisar todos los nodos | O(n), porque puede revisar todas las posiciones |
| Eliminar la primera | O(1), porque cambio cabeza | O(n), porque tengo que mover los datos |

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