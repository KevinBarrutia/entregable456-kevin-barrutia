/* for (let i = 1; i <= cantidadDevolver; i++) {
        let cantidad = Math.floor(Math.random() * numeroMaximo) + 1;

        const estaEnLista = array.filter(num => num === i);

        if (estaEnLista === undefined) {
            array.push(cantidad);
        }
    }

    contador = 1; */

function numerosAleatorios(cantidadDevolver, numeroMaximo) {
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


function crearElementos(elemento, nombre, cantidad){

    const comidasRandom = Math.floor(Math.random() * cantidad) + 1;

    const btn = document.createElement("button");
    btn.setAttribute("class", `${nombre} ${nombre}1`);
    btn.setAttribute("type", "button");

    const img = document.createElement("img");
    img.setAttribute("src",`img/${nombre}${comidasRandom}.png`);
    img.setAttribute("id", `${nombre}${comidasRandom}`);

    const p = document.createElement("p");
    p.textContent = `${nombre} ${comidasRandom}`;

    btn.append(img, p);

   elemento.append(btn)

}

// Creación de platos:

const platos = document.querySelector(".platos");

for (let i = 0; i < 4; i++) {
    crearElementos(platos, "comida", 10);
}

// Creación de postres:

const postres = document.querySelector(".postres")

for (let i = 0; i < 4; i++) {
    crearElementos(postres, "postre", 10);
}

// Creación de bebidas

const bebidas = document.querySelector(".bebidas")

for (let i = 0; i < 2; i++) {
    crearElementos(bebidas, "bebida", 4);
}
