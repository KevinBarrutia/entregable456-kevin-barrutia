import { Menu } from "./Menu.js";
import { categoryToImageName } from "./utils.js";

// DOOM ELEMENTS
const menu = new Menu();
const arrayDishes = ["comida", "postre", "bebida"]; // tipos de categorias seleccionadas en createSelection() (nombres de imagenes)
const arrayMenu = ["dishes", "desserts", "drinks"];
const btnNewOptions = document.getElementById("btnNewOptions");
const btnSaveMenu = document.getElementById("btn-save-menu");
const message = document.getElementById("message");

btnSaveMenu.addEventListener("click", () => {
  if (menu.saveMenu()) {
    message.textContent = "Menu guardado";
  } else {
    message.textContent =
      "Debes elegir un plato de cada categoría antes de guardar";
  }
});

// 1. crear selección por cateogria: llenar dishes, desserts, drinks en Menu.js
arrayDishes.forEach((category) => {
  menu.createSelection(category);
});

// 1.5cargar el menu guardado
const isSavedMenu = menu.loadMenu();

// 2. recorrer dishes.categoria y llamar a su metodo
showDishes(menu);

if (isSavedMenu) {
  arrayMenu.forEach((dish) => {
    const dishObject = menu.chosenDishes[dish];
    if (dishObject) {
      const elmDivMyMenu = document.querySelector(`.my-menu.${dish}`);
      const elmDivChild = elmDivMyMenu.firstElementChild;
      const elmImgChild = elmDivChild.firstElementChild;
      const elmSpanChild = elmDivChild.lastElementChild;

      elmDivChild.classList.add("my-menu-card", dish);
      elmImgChild.setAttribute(
        "src",
        `../img/${categoryToImageName(dish)}${dishObject.number}.png`,
      );
      elmImgChild.removeAttribute("hidden");
      elmSpanChild.removeAttribute("hidden");
      elmSpanChild.textContent = `${dishObject.name} ${dishObject.number}`;
    }
  });
}

// 3. Nueva generación de comidas
btnNewOptions.addEventListener("click", () => {
  arrayDishes.forEach((category) => {
    menu.createSelection(category);
  });
  showDishes(menu);
});

// Función que recorre las categorias:
function showDishes(Menu) {
  arrayMenu.forEach((dish) => {
    const menuElement = document.querySelector(`.menu-${dish}`);
    menuElement.replaceChildren();

    // elemento elegido
    const chosenDish = menu.chosenDishes[dish];

    // Elementos div padre de my-menu por categoria y sus elementos hijos
    const elmDivMyMenu = document.querySelector(`.my-menu.${dish}`);
    const elmDivChild = elmDivMyMenu.firstElementChild;
    const elmImgChild = elmDivChild.firstElementChild;
    const elmSpanChild = elmDivChild.lastElementChild;

    Menu.dishes[dish].forEach((dishObject) => {
      const divELement = dishObject.createElement();
      divELement.classList.add(`${dish}`); // <--
      menuElement.append(divELement);

      if (chosenDish !== null && chosenDish.number === dishObject.number) {
        dishObject.selectDish(true);
        Menu.chosenDishes[dish] = dishObject;
      }

      // evento burbujeo del div
      divELement.addEventListener("click", (event) => {
        Menu.selectDishes(dishObject);

        // agregarlo al menu
        elmDivMyMenu.firstElementChild.classList.add("my-menu-card");
        elmDivMyMenu.firstElementChild.classList.add(`${dish}`);
        elmImgChild.setAttribute(
          "src",
          `../img/${categoryToImageName(dish)}${dishObject.number}.png`,
        );
        elmImgChild.removeAttribute("hidden");
        elmSpanChild.removeAttribute("hidden");
        elmSpanChild.textContent = `${dishObject.name} ${dishObject.number}`;
      });
    });
  });
}

