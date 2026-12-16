import { Menu } from "./Menu.js";

const arrayDishes = [ 'comida', 'postre', 'bebida']; // tipos de categorias seleccionadas en createSelection() (nombres de imagenes)
const arrayMenu = ['dishes','desserts','drinks']

const menu = new Menu();

// 1. crear selección por cateogria: llenar dishes, desserts, drinks en Menu.js
arrayDishes.forEach(category =>{
    menu.createSelection(category);
});

// Función que recorre las categorias:
function showDishes(Menu){
  arrayMenu.forEach(dish =>{
    const menuElement = document.querySelector(`.menu-${dish}`);

    Menu.dishes[dish].forEach(dishObject => {
      const divELement = dishObject.createElement();
      divELement.classList.add(`${dish}`); // <--
      menuElement.append(divELement);
    });
  });
}

// 2. recorrer dishes.categoria y llamar a su metodo 
showDishes(menu);

// 3. Seleccionar un plato
arrayMenu.forEach(dish => {
    menu.dishes[dish].forEach(dishObject =>{
        dishObject.element.addEventListener("click", (event) => {
        menu.selectDishes(dishObject);
        console.log("Target:", event.currentTarget);
      })
    })
})




