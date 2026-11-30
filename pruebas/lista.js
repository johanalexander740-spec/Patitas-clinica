import ListaEnlazada from "../src/ListaEnlazada.js";
console.log("-----Resultados de pruebas nodos----")
const lista = new ListaEnlazada()

console.log("Cabeza (debe ser null):", lista.cabeza);
console.log("Cola (Debe ser null):", lista.cola);
console.log("Tamaño(El resultado total de los tamaños)", lista.tamanio);
console.log("¿Está vacía? (debe ser true):", lista.estaVacia());