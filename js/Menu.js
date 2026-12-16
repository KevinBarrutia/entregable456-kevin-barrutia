import { randomNumberArray } from "./utils.js";
import { Dish } from "./dish.js"; // ¿?

/* LÓGICA MOSTRAR COMIDAS ALEATORIAS:
    1. El método crearSelección en Menu.js llama a la función numerosAleatorios()
    de utils.js.
    2. Por cada número se instancia un objeto de la clase Dish (se crea un plato de tipo principal, postra, bebida)
    3. Cada uno de esos platos se guarda en el objeto literal Menu.dishes[] en su array respectivo
    4. Se muestra el html desde sript.js: Se llama al array dishes y por cada uno se crea un elemento con
    el método crearElemento de la clase Dish.
    5. Se muestran todo.
*/
export class Menu{
    constructor(){
        this.dishes = {
            dishes :  [],
            desserts : [],
            drinks : []
        };
        this.chosenDishes = {
            dishes : null,
            desserts : null,
            drinks : null
        };
    };

    selectDishes(dish){
        // Desmarcamos por cada categoria
        this.dishes[dish.category].forEach(d => {
            d.selectDish(false);
        })
        // Marcamos la actual
        dish.selectDish(true);

        // Agregamos el dish marcado a chosenDishes
        this.chosenDishes[dish.category] = dish;
    }

    // Método que genera una nueva selección aleatoria de platos sin repeticiones
    // Aquí categoria es el nombre que lleva la imagen
    createSelection(category){
        let arrayNumbers;
        
        switch (category) {
            case 'comida':
                arrayNumbers = randomNumberArray(4, 10);
                arrayNumbers.forEach(number => {
                    this.dishes.dishes.push(new Dish('dishes', number, category, `../img${category}${number}`));
                });
                break;
            case 'postre':
                arrayNumbers = randomNumberArray(4, 10);
                arrayNumbers.forEach(number => {
                    this.dishes.desserts.push(new Dish('desserts', number, category, `../img${category}${number}`));
                });
                break;
            case 'bebida':
                arrayNumbers = randomNumberArray(2, 5);
                arrayNumbers.forEach(number => {
                    this.dishes.drinks.push(new Dish('drinks', number, category, `../img${category}${number}`));
                });
                break;
            }
    }
}