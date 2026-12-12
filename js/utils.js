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

// parametro categoria: div del documento donde insertaremos los platos
// parametro 
const arrayPlatos = ['platos','postres','bebidas']
const cartaPlatos = null;
const cartaPostres = null;
const cartaBebidas = null;
export function mostrarPlatos(categoria, Menu){
  arrayPlatos.forEach(plato =>{
    const carta = document.querySelector(`carta-${plato}`);

    Menu.dishes.categoria

  });
}
