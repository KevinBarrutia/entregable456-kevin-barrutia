
function numerosAleatorios() {
    
}


function crearElementos(elemento, nombre, cantidad){

    let arrayNumeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

    const comidasRandom = Math.floor(Math.random() * cantidad) + 1;

    const numeroAleatorio = arrayNumeros.reduce;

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