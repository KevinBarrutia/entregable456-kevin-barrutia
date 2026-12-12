import { Menu } from "./Menu.js";

export function numerosAleatorios(cantidadDevolver, numeroMaximo) {
  let array = [];

  while (array.length < cantidadDevolver) {
    let numero = Math.floor(Math.random() * numeroMaximo) + 1;

    const estaEnLista = array.find(num => num === numero);

    if (estaEnLista == undefined) {
      array.push(numero);
    }
  }

 return array;
}

// parametro Menu: objeto menu1 instanciado
const arrayPlatos = ['platos','postres','bebidas']
export function mostrarPlatos(Menu){
  arrayPlatos.forEach(plato =>{
    const carta = document.querySelector(`.carta-${plato}`);

    Menu.dishes[plato].forEach(comida => {
      const obj = comida.crearElemento();
      carta.append(obj);
    });

  });
}
