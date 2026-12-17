import { Menu } from "./Menu.js";
import { categoryToImageName } from "./utils.js";

// DOOM ELEMENTS
const arrayDishes = [ 'comida', 'postre', 'bebida']; // tipos de categorias seleccionadas en createSelection() (nombres de imagenes)
const arrayMenu = ['dishes','desserts','drinks']
const btnNewOptions = document.getElementById("btnNewOptions");

const menu = new Menu();

// 1. crear selección por cateogria: llenar dishes, desserts, drinks en Menu.js
arrayDishes.forEach(category =>{
    menu.createSelection(category);
});

// Función que recorre las categorias:
function showDishes(Menu){
  arrayMenu.forEach(dish =>{
    const menuElement = document.querySelector(`.menu-${dish}`);
    menuElement.replaceChildren();

    const chosenDish = menu.chosenDishes[dish];

    const elmDivMyMenu = document.querySelector(`.my-menu.${dish}`);
    const elmDivChild = elmDivMyMenu.firstElementChild;
    const elmImgChild = elmDivChild.firstElementChild;
    const elmSpanChild = elmDivChild.lastElementChild;

    Menu.dishes[dish].forEach(dishObject => {
      const divELement = dishObject.createElement();
      divELement.classList.add(`${dish}`); // <--
      menuElement.append(divELement);

      if (chosenDish !== null && chosenDish.number === dishObject.number) {
        dishObject.selectDish(true);
        Menu.chosenDishes[dish] = dishObject
      }

      divELement.addEventListener("click", (event) => {
        Menu.selectDishes(dishObject);

        // agregarlo al menu
        elmDivMyMenu.firstElementChild.classList.add("my-menu-card");
        elmDivMyMenu.firstElementChild.classList.add(`${dish}`);
        elmImgChild.setAttribute("src", `../img/${categoryToImageName(dish)}${dishObject.number}.png`);
        elmImgChild.removeAttribute("hidden");
        elmSpanChild.removeAttribute("hidden");
        elmSpanChild.textContent = `${dishObject.name} ${dishObject.number}`;

        console.log("Target:", event.currentTarget);
      });

    });
  });
}

// 2. recorrer dishes.categoria y llamar a su metodo 
showDishes(menu);

// 3. Nueva generación de comidas
btnNewOptions.addEventListener("click", () => {
  arrayDishes.forEach(category =>{
    menu.createSelection(category);
  });
  showDishes(menu);
})

// 3. Seleccionar un plato | agregarlo a my-menu
/* arrayMenu.forEach(dish => {
    
  const elmDivMyMenu = document.querySelector(`.my-menu.${dish}`);
  const elmDivChild = elmDivMyMenu.firstElementChild;
  const elmImgChild = elmDivChild.firstElementChild;
  const elmSpanChild = elmDivChild.lastElementChild;

    menu.dishes[dish].forEach(dishObject =>{
        dishObject.element.addEventListener("click", (event) => {
        menu.selectDishes(dishObject);
        
        // agregarlo al menu
        elmDivMyMenu.firstElementChild.classList.add("my-menu-card");
        elmDivMyMenu.firstElementChild.classList.add(`${dish}`);
        elmImgChild.setAttribute("src",`../img/${categoryToImageName(dish)}${dishObject.number}.png`);
        elmImgChild.removeAttribute("hidden");
        elmSpanChild.removeAttribute("hidden");
        elmSpanChild.textContent = `${dishObject.name} ${dishObject.number}`;


        // const elemtMyMenu = menu.chosenDishes[dish]
        console.log("Target:", event.currentTarget);
      })
    })
}) */