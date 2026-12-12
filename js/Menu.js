import { numerosAleatorios } from "./utils.js";
import { Dish } from "./Dish.js";

/* LÓGICA:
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
            platos :  [],
            postres : [],
            bebidas : []
        };

        this.chosenDishes = {
            principal : [],
            postre : [],
            bebida : []
        };


    };

    // Método que genera una nueva selección aleatoria de platos sin repeticiones
    crearSeleccion(categoria){
        let arrayNumeros;
        
        /* if (categoria === 'bebida') {
            arrayNumeros = numerosAleatorios(2, 5);
        }else{
            arrayNumeros = numerosAleatorios(4, 10);
        } */
        switch (categoria) {
            case 'comida':
                arrayNumeros = numerosAleatorios(4, 10);
                arrayNumeros.forEach(number => {
                    this.dishes.platos.push(new Dish(categoria, number, categoria, `../img${categoria}${number}`));
                });
                break;
            case 'postre':
                arrayNumeros = numerosAleatorios(4, 10);
                arrayNumeros.forEach(number => {
                    this.dishes.postres.push(new Dish(categoria, number, categoria, `../img${categoria}${number}`));
                });
                break;
            case 'bebida':
                arrayNumeros = numerosAleatorios(2, 5);
                arrayNumeros.forEach(number => {
                    this.dishes.bebidas.push(new Dish(categoria, number, categoria, `../img${categoria}${number}`));
                });
                break;
            }
        
        /* arrayNumeros.forEach(number => {
            const dish = new Dish(categoria, number, categoria, `../img/${categoria}${number}`);
            this.dishes.principal.append(dish);
            
            this.dishes.principal.push(new Dish(categoria, number, categoria, `../img${categoria}${number}`));

        }); */
    }

    
}