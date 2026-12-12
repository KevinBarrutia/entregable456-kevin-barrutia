import { Menu } from "./Menu.js";
import { showDishes } from "./utils.js";

const arrayDishes = [ 'comida', 'postre', 'bebida']; // tipos de categorias seleccionadas en createSelection()

const menu = new Menu();

// 1. crear selección por cateogria: llenar dishes, desserts, drinks en Menu.js
arrayDishes.forEach(category =>{
    menu.createSelection(category);
});

// 2. recorrer dishes.categoria y llamar a su metodo 
// crearElemento usando la funcion showDishes
showDishes(menu);
