export function randomNumberArray(quantityReturn, maxNumber) {
  let array = [];

  while (array.length < quantityReturn) {
    let number = Math.floor(Math.random() * maxNumber) + 1;

    const isInList = array.find(num => num === number);

    if (isInList === undefined) {
      array.push(number);
    }
  }

 return array;
}

export const arrayMenu = ['dishes','desserts','drinks']

// Función que recorre las categorias:
// 1. por cada una se obtiene primero el elemento donde será insertado
// 2. Se recorre el objeto (pasado como parámetro) 
// Menu[dish] siendo dish el tipo de categoria (arrays dentro del objeto literal en Menu.js)
// 3. por cada objeto se crea una constante donde se guarda el elemento creado con createElement()
// 4. finalmente se agrega dentro del elemento obtenido en el paso 1.
// parametro Menu: objeto menu instanciado
export function showDishes(Menu){
  arrayMenu.forEach(dish =>{
    const menuElement = document.querySelector(`.menu-${dish}`);

    Menu.dishes[dish].forEach(dishObject => {
      const divELement = dishObject.createElement();
      menuElement.append(divELement);
    });

  });
}

/* export function selectDishes(category){

} */
