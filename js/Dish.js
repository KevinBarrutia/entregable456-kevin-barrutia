class Dish{
    constructor(category, number, name, image){
        this.category = category;
        this.number = number;
        this.name = name;
        this.image = image;
    }

    // Método que construye y devuelve el elemento DOOM

    mostrarPlatos(cantidad, numMaximo, nombre, elemento) {
        
        const arrayNumeros = numerosAleatorios(cantidad, numMaximo);

        for (let i = 1; i <= arrayNumeros.length; i++) {

            let number = arrayNumeros[i];

            const btn = document.createElement("button");
            btn.setAttribute("class", `${nombre} ${nombre}${i}`);
            btn.setAttribute("type", "button");
            
            const img = document.createElement("img");
            img.setAttribute("src",`img/${nombre}${number}.png`);
            img.setAttribute("id", `${nombre}${number}`);

            const p = document.createElement("p");
            p.textContent = `${nombre} ${number}`;

            btn.append(img, p);

            elemento.append(btn)
        }
    };

    // Método que marque o desmarque el plato como seleccionado, actualizando su aspecto.

    // recibo los numeros randoms de utils.js y luego creo cada plato
    
}