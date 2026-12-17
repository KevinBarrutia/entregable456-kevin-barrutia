import { imageToCategory, randomNumberArray } from "./utils.js";
import { Dish } from "./Dish.js";

const arrayMenu = ["dishes", "desserts", "drinks"];

/* LÓGICA MOSTRAR COMIDAS ALEATORIAS:
    1. El método crearSelección en Menu.js llama a la función numerosAleatorios()
    de utils.js.
    2. Por cada número se instancia un objeto de la clase Dish (se crea un plato de tipo principal, postra, bebida)
    3. Cada uno de esos platos se guarda en el objeto literal Menu.dishes[] en su array respectivo
    4. Se muestra el html desde sript.js: Se llama al array dishes y por cada uno se crea un elemento con
    el método crearElemento de la clase Dish.
    5. Se muestran todo.
*/
export class Menu {
  constructor() {
    this.dishes = {
      dishes: [],
      desserts: [],
      drinks: [],
    };
    this.chosenDishes = {
      dishes: null,
      desserts: null,
      drinks: null,
    };
  }

  selectDishes(dish) {
    // Desmarcamos por cada categoria
    this.dishes[dish.category].forEach((d) => {
      d.selectDish(false);
    });
    // Marcamos la actual
    dish.selectDish(true);

    // Agregamos el dish marcado a chosenDishes
    this.chosenDishes[dish.category] = dish;
  }

  // Método que genera una nueva selección aleatoria de platos sin repeticiones
  // Aquí categoria es el nombre que lleva la imagen
  createSelection(category) {
    const arrayNumbers =
      category === "bebida"
        ? randomNumberArray(2, 5)
        : randomNumberArray(4, 10);

    this.dishes[imageToCategory(category)] = [];

    arrayNumbers.forEach((number) => {
      this.dishes[imageToCategory(category)].push(
        new Dish(
          `${imageToCategory(category)}`,
          number,
          category,
          `../img/${category}${number}.png`,
        ),
      );
    });
  }

  saveMenu() {
    if (
      this.chosenDishes.dishes === null ||
      this.chosenDishes.desserts === null ||
      this.chosenDishes.drinks === null
    ) {
      return false;
    }
    const menuToSave = {
      dishes: {
        category: this.chosenDishes.dishes.category,
        number: this.chosenDishes.dishes.number,
        name: this.chosenDishes.dishes.name,
        image: this.chosenDishes.dishes.image,
      },
      desserts: {
        category: this.chosenDishes.desserts.category,
        number: this.chosenDishes.desserts.number,
        name: this.chosenDishes.desserts.name,
        image: this.chosenDishes.desserts.image,
      },
      drinks: {
        category: this.chosenDishes.drinks.category,
        number: this.chosenDishes.drinks.number,
        name: this.chosenDishes.drinks.name,
        image: this.chosenDishes.drinks.image,
      },
    };

    localStorage.setItem("savedMenu", JSON.stringify(menuToSave));
    return true;
  }

  loadMenu() {
    const savedData = localStorage.getItem("savedMenu");
    if (!savedData) {
      return false;
    }

    const parsedMenu = JSON.parse(savedData);

    arrayMenu.forEach((category) => {
      const item = parsedMenu[category];
      if (item) {
        this.chosenDishes[category] = new Dish(
          item.category,
          item.number,
          item.name,
          item.image,
        );
      }
    });

    return true;
  }
}
