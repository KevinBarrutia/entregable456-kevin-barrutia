import { Menu } from "./Menu.js";
import { mostrarPlatos } from "./utils.js";

const arrayDishes = [ 'comida', 'postre', 'bebida']; // tipos de categorias seleccionadas en crearSeleccion()
// const cartaPlatos = document.querySelector(".carta-platos");
// const cartaPostres = document.querySelector(".carta-postres");
// const cartaBebidas = document.querySelector(".carta-bebidas");

const menu1 = new Menu();

// 1. crear selección por cateogria: llenar dishes
arrayDishes.forEach(categoria =>{
    menu1.crearSeleccion(categoria);
});

// INTENTO 3 - Funcion en utilis.js
// 2. recorrer dishes.categoria y llamar a su metodo crearElemento
mostrarPlatos(menu1);



// INTENTO 1 - OBJETO : 2. recorrer dishes.categoria y llamar a su metodo crearElemento
/* Object.keys(menu1.dishes).forEach(element =>{
    element.forEach(obj => {
        const elemento = obj.crearElemento();
        carta.append(elemento);
    })
}); */

// INTENTO 2 - Llamadas individuales: 2. recorrer dishes.categoria y llamar a su metodo crearElemento
/* menu1.dishes.platos.forEach(obj => {
    const elemento = obj.crearElemento();
    cartaPlatos.append(elemento);
});

menu1.dishes.postres.forEach(obj => {
    const elemento = obj.crearElemento();
    cartaPostres.append(elemento);
});

menu1.dishes.bebidas.forEach(obj => {
    const elemento = obj.crearElemento();
    cartaBebidas.append(elemento);
}); */
