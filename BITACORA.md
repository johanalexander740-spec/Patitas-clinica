# Patitas-clinica
Aprendizaje de Nodos y la diferencia de arrays con una clínica veterinaria
# Min reto 1 
Crear el proyecto y representar atenciones clínicas como nodos enlazados manualmente, recorriéndolos de principio a fin.

# Pasos
Cree el nodo con su configuracion en Nodo, para que luego en nodos se pueda llamar la configuracion (tengo entendido que asi funciona esto).

Luego se crean los objetos con los datos del moodle, esos objetos adoptan la configuracion del class Nodo creado en Nodo.

Enlace los nodos n1, n2 y n3 de manera manual y luego construi el while que lee cada dato de cada objeto para luego sumarlo a la constante let costoTotal y lo suma con el dato.costo de todos los objetos.

Asi luego muestra en el console.log  muestra el costo total de todas las intervenciones de la gata Lola y en orden cronologico sus atenciones.

# Lo que aprendi

Entendi que cada nodo da null por defecto si no se le asigna un nodo contiguo, al terminar en null finaliza el recorrido de los nodos.

El head se llama asi mismo y es el que permite hacer el recorrido de los nodos, sin el no se podria empezar la lectura de los nodos.

en Nodo.js creamos la estructura, y se deja .siguiente = null, para que en nodos podamos asignarle el nodo que queramos y que sigue en la secuencia.


# Paso 6
N1 -> NULL -> N3 -> NULL
Lo que sucede en este recorrido de nodos es que al no asignar un nodo despues del primero el ciclo se rompe y termina el recorrido.