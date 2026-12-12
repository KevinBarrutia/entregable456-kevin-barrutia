import { Menu } from "./Menu.js";

const arrayDishes = [ 'comida', 'postre', 'bebida']; // tipos de categorias seleccionadas en crearSeleccion()
const cartaPlatos = document.querySelector(".carta-platos");
const cartaPostres = document.querySelector(".carta-postres");
const cartaBebidas = document.querySelector(".carta-bebidas");


const menu1 = new Menu();


// 1. crear selección por cateogria: llenar dishes
arrayDishes.forEach(categoria =>{
    menu1.crearSeleccion(categoria);
});

// 2. recorrer dishes.categoria y llamar a su metodo crearElemento
/* Object.keys(menu1.dishes).forEach(element =>{
    element.forEach(obj => {
        const elemento = obj.crearElemento();
        carta.append(elemento);
    })
}); */

// 2. recorrer dishes.categoria y llamar a su metodo crearElemento
menu1.dishes.platos.forEach(obj => {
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
});
